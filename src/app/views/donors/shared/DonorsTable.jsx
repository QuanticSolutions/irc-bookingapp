import React, { useState, useEffect } from 'react';
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Visibility, Edit, Delete } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import { Typography, Button, IconButton } from "@mui/material";
import { Breadcrumb } from "app/components";
import { getDonors, deleteDonor } from "../../../../api/Consumer";
// Mock CardHeader component (using Box and Typography for styling)
const CardHeader = styled(Box)(() => ({
  display: "flex",
  padding: "24px 24px 11px 24px",
  alignItems: "center",
  justifyContent: "space-between"
}));

// Mock Title component
const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  textTransform: "capitalize"
}));

// Mock Paragraph component
const Paragraph = (props) => (
    <Typography variant="body1" {...props}>{props.children}</Typography>
);

// Mock ConfirmationDialog component
const ConfirmationDialog = ({ open, text, title, btnTitle, onYesClick, onCloseClick }) => {
    if (!open) return null;
    
    return (
        <Box 
            sx={{
                position: 'fixed', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%', 
                bgcolor: 'rgba(0, 0, 0, 0.5)', 
                zIndex: 9999,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}
        >
            <Card sx={{ p: 4, width: 300, textAlign: 'center' }}>
                <Typography variant="h6" gutterBottom>{title}</Typography>
                <Typography variant="body1" sx={{ mb: 3 }}>{text}</Typography>
                <Box display="flex" justifyContent="space-around">
                    <Button variant="contained" color="error" onClick={onYesClick}>
                        {btnTitle}
                    </Button>
                    <Button variant="outlined" onClick={onCloseClick}>
                        Cancel
                    </Button>
                </Box>
            </Card>
        </Box>
    );
};


// --- MOCK API FUNCTIONS (Reused logic from DonorManagement.jsx) ---
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));


// Styled Table (Used to style the native MUI Table)
const StyledTable = styled(Table)(() => ({
  whiteSpace: "pre",
  "& th": {
    fontWeight: "bold",
    background: "#222A45", // Header background color
    color: "#fff", // Header text color
    borderWidth: "0 !important",
    textAlign: "center",
    padding: "16px 11px",
    width: "100%",
  },
  "& td": { 
    borderBottom: "1px solid rgba(224, 224, 224, 1)",
    textAlign: "center",
    padding: "11px",
  },
  "& .name-cell": {
    textAlign: "center !important",
  }
}));

const populateDonors = (setDonors, setFilteredDonors, searchTerm) => {
  getDonors()
    .then(
      donors => {
        setDonors(donors);
        
        if (searchTerm) {
          const filtered = donors.filter(donor => donor.id?.toString() === searchTerm || donor.name?.toLowerCase().includes(searchTerm.toLowerCase()));
          setFilteredDonors(filtered);
        } else {
          setFilteredDonors(donors);
        }
      }
    )
    .catch(error => {
        console.error("Error loading donors:", error);
    });
}

export default function DonorsTable() {

  const [donors, setDonors] = useState([]);
  const [filteredDonors, setFilteredDonors] = useState([]);
  const [open, setOpen] = useState(false);
  const [donorToDeleteId, setDonorToDeleteId] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Mocking useLocation and queryParams for a self-contained environment
  const searchTerm = null; 

  const handleFilter = (event) => {
    const { value } = event.target;
    if (value === "all") {
      setFilteredDonors(donors);
    } 
  }

  const columns = [
    { field: "id", headerName: "ID", align: "center", flex: 1 },
    { field: "name", headerName: "Donation For", align: "left", flex: 1 },
    { field: "edit", headerName: "Edit", align: "center", flex: 1 },
    { field: "delete", headerName: "Delete", align: "center", flex: 1 },
  ];

  const handleDeleteConfirmed = async () => {
    setOpen(false);
    if (donorToDeleteId) {
        setLoading(true);
        try {
            await deleteDonor(donorToDeleteId);
            // After successful deletion, refresh the data
            populateDonors(setDonors, setFilteredDonors, searchTerm);
            setDonorToDeleteId(null);
        } catch (error) {
            console.error("Deletion failed:", error);
            // In a real app, use a modal/snackbar, not alert
            console.error("Failed to delete donor. See console for details.");
        } finally {
            setLoading(false);
        }
    }
  };

  useEffect(
    () => {
        setLoading(true);
        populateDonors(setDonors, setFilteredDonors, searchTerm);
        setLoading(false);
    },
    [searchTerm]
  )
  
  return (
    <Card elevation={3} sx={{ pt: "20px", mb: 3 }}>
      <Box overflow="auto" sx={{ maxHeight: 400, width: '100%' }}>
        <StyledTable>
            <TableHead>
                <TableRow>
                    {columns.map((column) => (
                        <TableCell key={column.field} align={column.align || 'center'}>
                            {column.headerName}
                        </TableCell>
                    ))}
                </TableRow>
            </TableHead>
            <TableBody>
                {loading ? (
                    <TableRow>
                        <TableCell colSpan={5} align="center">Loading donors...</TableCell>
                    </TableRow>
                ) : filteredDonors.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={5} align="center">No donors found.</TableCell>
                    </TableRow>
                ) : (
                    filteredDonors.map((donor) => (
                        <TableRow key={donor.id} hover>
                            <TableCell align="center">{donor.id}</TableCell>
                            <TableCell className="name-cell">{donor.name}</TableCell>
                            <TableCell align="center">
                                {/* Edit Action */}
                                <a 
                                    href={`/donor/edit/${donor.id}`} 
                                    onClick={() => localStorage.setItem("Donor Id", donor.id)} 
                                    style={{ cursor: 'pointer' }}
                                >
                                    <IconButton size="small" aria-label="edit">
                                        <Edit color="action" />
                                    </IconButton>
                                </a>
                            </TableCell>
                            <TableCell align="center">
                                {/* Delete Action */}
                                <IconButton 
                                    size="small"
                                    aria-label="delete"
                                    onClick={(e) => { e.preventDefault(); setDonorToDeleteId(donor.id); setOpen(true); }} 
                                    style={{ cursor: 'pointer' }}
                                    disabled={loading}
                                >
                                    <Delete color="error" />
                                </IconButton>
                            </TableCell>
                        </TableRow>
                    ))
                )}
            </TableBody>
        </StyledTable>
      </Box>
      <ConfirmationDialog 
          open={open} 
          text={`Are you sure you want to delete donor ID: ${donorToDeleteId}?`} 
          title="Confirmation" 
          btnTitle="Delete" 
          onYesClick={handleDeleteConfirmed} 
          onCloseClick={() => setOpen(false)} 
      />
    </Card>
  );
}