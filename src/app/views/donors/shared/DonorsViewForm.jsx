import React, { useState, useEffect } from "react";
import { 
  TextField, 
  Button, 
  Box, 
  Stack, 
  List, 
  ListItem, 
  ListItemText, 
  ListItemSecondaryAction, 
  IconButton, 
  Typography,
  Grid
} from "@mui/material";
import { Edit as EditIcon, Delete as DeleteIcon, Add as AddIcon } from "@mui/icons-material";
import { styled } from "@mui/material/styles";

// --- MOCK COMPONENTS (To resolve "app/components" error) ---

// Mock Breadcrumb component
const Breadcrumb = ({ routeSegments }) => (
    <Box sx={{ p: 2, bgcolor: '#f4f4f4', borderRadius: 1 }}>
        <Typography variant="body2" color="textSecondary">
            {routeSegments.map((segment, index) => (
                <span key={index}>{segment.name}{index < routeSegments.length - 1 ? ' / ' : ''}</span>
            ))}
        </Typography>
    </Box>
);

// Mock SimpleCard component
const SimpleCard = ({ title, children }) => (
    <Box sx={{ 
        p: 3, 
        borderRadius: 2, 
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', 
        bgcolor: 'white' 
    }}>
        <Typography variant="h6" gutterBottom>{title}</Typography>
        <Box sx={{ pt: 2 }}>{children}</Box>
    </Box>
);

// --- MOCK API FUNCTIONS (To resolve "../../../../api/donorApi" error) ---
// Note: In a real app, these would be imported from a separate file.
const MOCK_DONORS_DATA = [
    { id: 1, name: "Google Fund" },
    { id: 2, name: "Jane Doe" },
    { id: 3, name: "Microsoft Philanthropies" },
];
let nextId = MOCK_DONORS_DATA.length + 1;

// Utility function to simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const mockGetDonors = async () => {
    await delay(500);
    return MOCK_DONORS_DATA.sort((a, b) => a.id - b.id);
};

const mockCreateDonor = async (data) => {
    await delay(300);
    const newDonor = { id: nextId++, name: data.name };
    MOCK_DONORS_DATA.push(newDonor);
    return newDonor;
};

const mockUpdateDonor = async (id, data) => {
    await delay(300);
    const index = MOCK_DONORS_DATA.findIndex(d => d.id === id);
    if (index === -1) throw new Error("Donor not found");
    MOCK_DONORS_DATA[index].name = data.name;
    return MOCK_DONORS_DATA[index];
};

const mockDeleteDonor = async (id) => {
    await delay(300);
    const index = MOCK_DONORS_DATA.findIndex(d => d.id === id);
    if (index === -1) throw new Error("Donor not found");
    MOCK_DONORS_DATA.splice(index, 1);
    return { id };
};

// Map mock functions to the expected imports
const getDonors = mockGetDonors;
const createDonor = mockCreateDonor;
const updateDonor = mockUpdateDonor;
const deleteDonor = mockDeleteDonor;

// --- END MOCK IMPLEMENTATIONS ---


const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  // Using fixed media queries for responsive design
  // [theme.breakpoints.down("sm")]: { margin: "16px" }, // Removed theme usage
  '@media (max-width: 600px)': { margin: '16px' }, 
  "& .breadcrumb": {
    marginBottom: "30px",
    // [theme.breakpoints.down("sm")]: { marginBottom: "16px" } // Removed theme usage
    '@media (max-width: 600px)': { marginBottom: '16px' }
  }
}));

const DonorManagement = () => {
  const [donors, setDonors] = useState([]);
  const [donorName, setDonorName] = useState("");
  const [editingDonorId, setEditingDonorId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDonors = async () => {
    setLoading(true);
    setError(null);
    try {
      // Using the mock/imported getDonors
      const data = await getDonors();
      setDonors(data);
    } catch (e) {
      console.error("Failed to fetch donors:", e);
      // Removed the external reference to API connection check
      setError("Failed to load donors."); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  const handleChange = (event) => {
    setDonorName(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (donorName.trim() === "") return;

    setLoading(true);
    setError(null);

    try {
      if (editingDonorId) {
        // Update Donor
        await updateDonor(editingDonorId, { name: donorName });
        // After successful update, clear the form and reset editing state
        setEditingDonorId(null);
      } else {
        // Create Donor
        await createDonor({ name: donorName });
      }
      setDonorName("");
      await fetchDonors(); // Reload the list
    } catch (e) {
      console.error("API call failed:", e);
      setError(`Failed to ${editingDonorId ? "update" : "create"} donor. (Check console for details)`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (donor) => {
    setEditingDonorId(donor.id);
    setDonorName(donor.name);
    // Scroll to the form for easy editing
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    // Replaced window.confirm with console log as per instructions
    console.log(`Attempting to delete donor with ID: ${id}`); 
    
    setLoading(true);
    setError(null);
    try {
      await deleteDonor(id);
      await fetchDonors(); // Reload the list
    } catch (e) {
      console.error("Failed to delete donor:", e);
      setError("Failed to delete donor. There might be related records. (Check console for details)");
    } finally {
      setLoading(false);
    }
  };
  
  const handleCancelEdit = () => {
    setEditingDonorId(null);
    setDonorName("");
  }

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "Donation For" }]} />
      </Box>

      <Stack spacing={3}>
        <SimpleCard title={editingDonorId ? "Edit Donor" : "Add New Donor"}>
          <form onSubmit={handleSubmit}>
            {/* Added Grid import and replaced usage of Grid2 */}
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={8}>
                <TextField
                  label="Donor Name"
                  variant="outlined"
                  fullWidth
                  name="donorName"
                  value={donorName}
                  onChange={handleChange}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box display="flex" gap={1}>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    type="submit" 
                    disabled={loading || donorName.trim() === ""}
                    startIcon={editingDonorId ? <EditIcon /> : <AddIcon />}
                    sx={{ flexGrow: 1 }} // Ensure button takes space
                  >
                    {loading ? "Processing..." : editingDonorId ? "Update Donor" : "Add Donor"}
                  </Button>
                  {editingDonorId && (
                    <Button 
                      variant="outlined" 
                      color="secondary"
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </Button>
                  )}
                </Box>
              </Grid>
            </Grid>
            {error && <Typography color="error" sx={{ mt: 2, p: 1, border: '1px solid red', borderRadius: 1 }}>{error}</Typography>}
          </form>
        </SimpleCard>

        <SimpleCard title="Existing Donors">
          {loading && !donors.length ? (
            <Typography>Loading donors...</Typography>
          ) : donors.length === 0 ? (
            <Typography>No donors found. Add one above!</Typography>
          ) : (
            <List sx={{ maxHeight: 400, overflowY: 'auto', border: '1px solid #eee', borderRadius: 2 }}>
              {donors.map((donor) => (
                <ListItem 
                    key={donor.id} 
                    divider 
                    sx={{ 
                        bgcolor: editingDonorId === donor.id ? '#fff3e0' : 'white', // Highlight if editing
                        '&:hover': { bgcolor: '#f5f5f5' } 
                    }}
                >
                  <ListItemText primary={donor.name} secondary={`ID: ${donor.id}`} />
                  <ListItemSecondaryAction>
                    <IconButton edge="end" aria-label="edit" onClick={() => handleEdit(donor)} disabled={loading}>
                      <EditIcon color="action"/>
                    </IconButton>
                    <IconButton edge="end" aria-label="delete" onClick={() => handleDelete(donor.id)} disabled={loading}>
                      <DeleteIcon color="error"/>
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          )}
        </SimpleCard>
      </Stack>
    </Container>
  );
};

export default DonorManagement;