import React, { useState, useEffect } from "react";
import {
	Button,
	// Removed unused imports specific to the original complex form (Checkbox, FormControlLabel, LocalizationProvider, DatePicker, AdapterDayjs, MenuItem, Select, InputLabel, FormControl, FormHelperText)
	Alert,
	Snackbar,
	TextField,
	Stack,
	Box,
	styled,
	Grid,
	Typography, // Used for SimpleCard title
} from "@mui/material";
import { isAuthenticated, updateDonor } from "../../../../api/Consumer";

const Container = styled("div")(({ theme }) => ({
	margin: "30px",
	// Use standard media query syntax since a full MUI theme object is unavailable
	"@media (max-width: 600px)": { margin: "16px" },
	"& .breadcrumb": {
		marginBottom: "30px",
		"@media (max-width: 600px)": { marginBottom: "16px" }
	}
}));

const Breadcrumb = ({ routeSegments }) => (
	<Box>
		{routeSegments.map((segment, index) => (
			<span key={index} style={{ color: index === routeSegments.length - 1 ? '#000' : '#888' }}>
				{segment.name}
				{index < routeSegments.length - 1 && ' / '}
			</span>
		))}
	</Box>
);

const SimpleCard = ({ title, children }) => (
	// Using standard styling for the SimpleCard wrapper
	<Grid item xs={12} sx={{ marginBottom: 3, padding: 2, border: '1px solid #ccc', borderRadius: '8px' }}>
		{/* Using Typography for Mui consistency in title */}
		<Typography variant="h6" sx={{ margin: '0 0 16px 0', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>{title}</Typography>
		{children}
	</Grid>
);

const Span = styled('span')({}); // Mocking Span

// Renamed component from EventForm to DonorsForm
const DonorsForm = () => {
	const [formData, setFormData] = useState({
		// MINIMAL: Only the name field remains
		name: "",
	});

	// Only error (for validation) and success states remain relevant
	const [error, setError] = useState(false);
	const [showSuccess, setShowSuccess] = useState(false);

	// Removed all event-related states (events, discounts, tiers, venues, dateError, conflictError, etc.)
	
	const handleChange = (event) => {
		const { name, value } = event.target;
		// Simple state update for the single field
		setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
		
		// Removed complex event-related logic
	};

    // Removed all complex helper functions (handleDateChange, convertTimeToMinutes, checkEventConflict, handlePaymentChange)

    // Simplified validation: check only for name
	const validate = () => {
		if (!formData.name.trim()) {
			setError(true);
			return false; 
		}

		setError(false);
		return true;
	}

	const handleSubmit = (event) => {
		event.preventDefault();
		const isValid = validate();
		
		if (isValid) {
			const finalFormData = {
				name: formData.name.trim(),
                // Only name is sent in the payload
			};
            
            // Using the new, donor-focused API function
			updateDonor({ newDonor: finalFormData })
				.then(
					(res) => {
						
						setShowSuccess(true);
						// Reset form
						setFormData({ name: "" });
                        
						setTimeout(() => {
							console.log("Navigation/Success action mock.");
						}, 1000);
					}
				).catch(error => {
                    console.error("Donor creation failed:", error);
                    // Show a general error for API failure
                    setError(true);
                });
		} else {
            console.error("Form validation failed: Name is required.");
        }
	};

	const handleCloseSnackbar = () => {
		setShowSuccess(false);
        setError(false);
	};
    
    // Removed handleCloseConflictError

	useEffect(() => {
		if (!isAuthenticated()) {
			console.log("User not authenticated mock.");
		}
		// Removed all initial data fetching (tiers, discounts, events, etc.)
	}, []);

	return (
		<Container>
			<Box className="breadcrumb">
				{/* Updated Breadcrumb name */}
				<Breadcrumb routeSegments={[{ name: "Add New Donor (Minimal)" }]} />
			</Box>
			<Stack spacing={1}>
				<form onSubmit={handleSubmit}>
					<Grid container spacing={2}>

						{/* MINIMAL DONOR INFORMATION CARD */}
						{/* Replaced 'Personal Information' with 'Donor Name' and removed all other cards */}
						<SimpleCard title="Donor Name">
							<Grid container spacing={2} sx={{ mt: 1 }}>
								<Grid item xs={12}> {/* Use full width for the single field */}
									<Stack spacing={3}>
										<TextField 
                                            label="Donor Name (Required)" 
                                            variant="outlined" 
                                            fullWidth 
                                            name="name" 
                                            value={formData.name} 
                                            onChange={handleChange} 
                                            required 
											error={error && !formData.name.trim()}
											helperText={error && !formData.name.trim() ? "Donor name cannot be empty." : "Enter the full name of the donor."}
                                        />
									</Stack>
								</Grid>
							</Grid>
						</SimpleCard>
                        {/* Removed all other SimpleCard sections (Event Information, Discounts, Payments, etc.) */}
					</Grid>
					<Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end", mt: 3 }}>
						<Button variant="contained" type="submit" sx={{ backgroundColor: "#222A45", padding: "10px 20px" }}>
							<Span sx={{ textTransform: "capitalize" }}>Submit Donor</Span>
						</Button>
					</Box>
				</form>
			</Stack >
			{/* Success Snackbar */}
			<Snackbar
				open={showSuccess}
				autoHideDuration={4000}
				onClose={handleCloseSnackbar}
				anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
			>
				<Alert
					onClose={handleCloseSnackbar}
					severity="success"
					variant="filled"
					sx={{ width: '100%' }}
				>
					Donor record created successfully!
				</Alert>
			</Snackbar>
            {/* Error Snackbar for validation or API failure */}
             <Snackbar
				open={error}
				autoHideDuration={6000}
				onClose={handleCloseSnackbar}
				anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
			>
				<Alert
					onClose={handleCloseSnackbar}
					severity="error"
					variant="filled"
					sx={{ width: '100%' }}
				>
					{/* Display a relevant error message based on validation/API status */}
					{error && !formData.name.trim() ? "Please enter the Donor Name." : "An API error occurred during submission."}
				</Alert>
			</Snackbar>
            {/* Removed Snackbar for conflict errors */}
		</Container >
	);
};

// Renamed default export
export default DonorsForm;