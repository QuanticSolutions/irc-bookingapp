import { useState, useEffect } from 'react';
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Table from "@mui/material/Table";
import { DataGrid } from "@mui/x-data-grid";
import { Visibility, Edit, Delete } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import { Paragraph } from "app/components/Typography";
import { useLocation } from "react-router-dom";
import ConfirmationDialog from "../../../components/ConfirmationDialog";
import { getDonations, deleteDonation } from "../../../../api/Consumer";

const CardHeader = styled(Box)(() => ({
  display: "flex",
  paddingLeft: "24px",
  paddingRight: "24px",
  marginBottom: "11px",
  alignItems: "center",
  justifyContent: "space-between"
}));

const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  textTransform: "capitalize"
}));

const StyledTable = styled(Table)(() => ({
  minWidth: 650,
  "& th": {
    fontWeight: "bold",
  },
  "& td, & th": {
    padding: "11px",
    textAlign: "center",
  },
}));

const DonationTable = styled(Table)(() => ({
  minWidth: 0,
  whiteSpace: "pre",
  "& small": {
    width: 50,
    height: 15,
    borderRadius: 500,
    boxShadow: "0 0 2px 0 rgba(0, 0, 0, 0.11), 0 2px 2px 0 rgba(0, 0, 0, 0.24)"
  },
  "& td": { borderBottom: "none" },
  "& td:first-of-type": { paddingLeft: "16px !important" }
}));

const populateDonations = (setDonations, setFilteredDonations, searchTerm) => {
  getDonations()
    .then(
      donations => {
        setDonations(donations);
        setFilteredDonations(donations)
        if (searchTerm) {
          const filtered = donations.filter(donation => donation.id?.toString() === searchTerm);
          setFilteredDonations(filtered);
        } else {
          setFilteredDonations(donations);
        }
      }
    )
}

export default function DonationsTable() {

  const [donations, setDonations] = useState([]);
  const [filteredDonations, setFilteredDonations] = useState([]);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get("id");
  const [filterModel, setFilterModel] = useState({
    items: [],
  });

  const handleFilter = (event) => {
    const { value } = event.target;
    if (value == "all") {
      setFilteredDonations(donations);
    }
    else if (value == "high") {
      setFilteredDonations(donations.filter(d => d.amount >= 200));
    }
    else if (value == "medium") {
      setFilteredDonations(donations.filter(d => d.amount >= 100 && d.amount < 200));
    }
    else {
      setFilteredDonations(donations.filter(d => d.amount < 100));
    }
  }

  const columns = [
    { field: "id", headerName: "ID", flex: 1, headerAlign: "center" },
    { field: "first", headerName: "First Name", flex: 1, headerAlign: "center" },
    { field: "cnic", headerName: "CNIC", flex: 1, headerAlign: "center" },
    { field: "phone", headerName: "Phone", flex: 1, headerAlign: "center" },
    { field: "amount", headerName: "Amount", flex: 1, headerAlign: "center" },
    { field: "note", headerName: "Notes", flex: 1, headerAlign: "center" },
    { field: "method", headerName: "Donation Method", flex: 1, headerAlign: "center" },
    { field: "donor", headerName: "Donation For", flex: 1, headerAlign: "center" },
    
    // {
    //   field: "view", headerName: "View", flex: 1, headerAlign: "center",
    //   renderCell: (params) => (<a href="donation/view" onClick={() => localStorage.setItem("Donation Id", params.id)} >
    //     <Visibility />
    //   </a >)
    // },
    // {
    //   field: "edit", headerName: "Edit", flex: 1, headerAlign: "center",
    //   renderCell: (params) => (<a href="donation/edit" onClick={() => localStorage.setItem("Donation Id", params.id)}>
    //     <Edit />
    //   </a>)
    // },
    {
      field: "delete", headerName: "Delete", flex: 1, headerAlign: "center",
      renderCell: (params) => (<a href="#" onClick={() => { localStorage.setItem("Donation Id", params.id); setOpen(true) }}>
        <Delete />
      </a>)
    },
  ];

  useEffect(
    () => {
      populateDonations(setDonations, setFilteredDonations, searchTerm)
    },
    []
  )

  return (
    <Card elevation={3} sx={{ pt: "20px", mb: 3 }}>
      <CardHeader>
        <Title>Donations</Title>
        <Select size="small" defaultValue="all" onChange={handleFilter}>
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="high">High Amount ($200+)</MenuItem>
          <MenuItem value="medium">Medium Amount ($100-$199)</MenuItem>
          <MenuItem value="low">Low Amount ($100)</MenuItem>
        </Select>
      </CardHeader>

      <Box overflow="auto" px={3}>
        <DonationTable>
          <DataGrid rows={filteredDonations} columns={columns}
            pageSize={5}
            sx={{
              width: "100%",
              "@media (max-width: 1440px)": {
                width: "150%",
                overflow: "scroll",
              },
              "@media (max-width: 768px)": {
                width: "185%",
                overflow: "scroll",
              },
              "@media (max-width: 425px)": {
                width: "290%",
                overflow: "scroll",
              },
              "@media (max-width: 375px)": {
                width: "320%",
                overflow: "scroll",
              },
              "@media (max-width: 320px)": {
                width: "340%",
                overflow: "scroll",
              },
              "& .MuiDataGrid-columnHeaders": {
                background: "#222A45 !important",
                textAlign: "center !important"
              },
              "& .MuiDataGrid-columnHeader": {
                background: "#222A45 !important",
                color: "#fff !important",
                textAlign: "center !important",
                borderWidth: "0 !important"
              },
              "& .MuiDataGrid-cell": {
                textAlign: "center !important"
              },
              "& .MuiDataGrid-menuIconButton": {
                color: "#fff !important"
              },
              "& .MuiDataGrid-sortIcon": {
                color: "#fff !important"
              },
            }} />
          <ConfirmationDialog open={open} text="Delete Donation" title="Confirmation" btnTitle="Yes" onYesClick={() => { setOpen(false); deleteDonation(localStorage.getItem("Donation Id")).then(e => window.location.href = "/donations") }} onCloseClick={() => setOpen(false)} />
        </DonationTable>
      </Box>
    </Card>
  );
}