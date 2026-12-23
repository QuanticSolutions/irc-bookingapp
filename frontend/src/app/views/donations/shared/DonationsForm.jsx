import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import {
	Alert,
	Snackbar
} from "@mui/material";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { Span } from "app/components/Typography";
import { createDonation } from "../../../../api/Consumer";

const Container = styled("div")(({ theme }) => ({
	margin: "30px",
	[theme.breakpoints.down("sm")]: { margin: "16px" },
	"& .breadcrumb": {
		marginBottom: "30px",
		[theme.breakpoints.down("sm")]: { marginBottom: "16px" }
	}
}));

const DonationForm = () => {
	const [formData, setFormData] = useState({
		first: "",
		last: "",
		email: "",
		phone: "",
		amount: 0,
		note: "",
	});
	const [error, setError] = useState(false);
	const [showSuccess, setShowSuccess] = useState(false);
	const [showError, setShowError] = useState(false);

	const handleChange = (event) => {
		const { name, value } = event.target;
		setFormData((prevFormData) => {
			let updatedData = { ...prevFormData, [name]: value };
			return updatedData;
		});
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		const isValid = validate();
		if (isValid) {
			console.log("Donation submitted:", formData);
			createDonation(formData).then(
				res=>{
					setShowSuccess(true);
				}
			)	
			setFormData({
				first: "",
				last: "",
				email: "",
				phone: "",
				amount: 0,
				note: "",
			});
		}
	};

	const validate = () => {
		if (!formData.first || !formData.last || !formData.email || !formData.phone || !formData.amount) {
			setError(true);
			return false;
		}
		if (!/\S+@\S+\.\S+/.test(formData.email)) {
			setError(true);
			return false;
		}
		if (formData.amount <= 0) {
			setError(true);
			return false;
		}
		setError(false);
		return true;
	}

	const handleCloseSuccess = () => {
		setShowSuccess(false);
	};

	const handleCloseError = () => {
		setShowError(false);
	};

	return (
		<Container>
			<Box className="breadcrumb">
				<Breadcrumb routeSegments={[{ name: "Make Donation" }]} />
			</Box>
			<Stack spacing={1}>
				<form onSubmit={handleSubmit}>
					<Grid container spacing={2}>
						<SimpleCard title="Personal Information">
							<Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
								<Grid size={{ md: 6, xs: 12 }}>
									<Stack spacing={3}>
										<TextField 
											label="First Name" 
											variant="outlined" 
											fullWidth 
											name="first" 
											value={formData.first} 
											onChange={handleChange} 
											error={error && !formData.first}
											helperText={error && !formData.first ? "First name is required" : ""}
											required 
										/>
										<TextField 
											label="Email" 
											variant="outlined" 
											fullWidth 
											name="email" 
											type="email" 
											value={formData.email} 
											onChange={handleChange}
											error={error && (!formData.email || !/\S+@\S+\.\S+/.test(formData.email))}
											helperText={error && (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) ? "Valid email is required" : ""}
											required 
										/>
									</Stack>
								</Grid>
								<Grid size={{ md: 6, xs: 12 }}>
									<Stack spacing={3}>
										<TextField 
											label="Last Name" 
											variant="outlined" 
											fullWidth 
											name="last" 
											value={formData.last} 
											onChange={handleChange}
											error={error && !formData.last}
											helperText={error && !formData.last ? "Last name is required" : ""}
											required 
										/>
										<TextField 
											label="Phone Number" 
											variant="outlined" 
											fullWidth 
											name="phone" 
											value={formData.phone} 
											onChange={handleChange}
											error={error && !formData.phone}
											helperText={error && !formData.phone ? "Phone number is required" : ""}
											onKeyDown={(e) => {
												if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
													e.preventDefault()
												}
											}} 
											required 
										/>
									</Stack>
								</Grid>
							</Grid>
						</SimpleCard>
						<SimpleCard title="Donation Information">
							<Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
								<Grid size={{ md: 6, xs: 12 }}>
									<Stack spacing={3}>
										<TextField
											label="Donation Amount"
											variant="outlined"
											fullWidth
											name="amount"
											type="number"
											value={formData.amount === 0 ? "" : formData.amount}
											onChange={handleChange}
											error={error && formData.amount <= 0}
											helperText={error && formData.amount <= 0 ? "Amount must be greater than 0" : ""}
											inputProps={{ min: "1", step: "0.01" }}
											required
										/>
									</Stack>
								</Grid>
								<Grid size={{ md: 6, xs: 12 }}>
									<Stack spacing={3}>
										<TextField
											label="Notes (Optional)"
											variant="outlined"
											fullWidth
											name="note"
											multiline
											rows={4}
											value={formData.note}
											onChange={handleChange}
											placeholder="Any special instructions or dedication for your donation..."
										/>
									</Stack>
								</Grid>
							</Grid>
						</SimpleCard>
					</Grid>
					<Box sx={{ width: "100%", display: "flex", justifyContent: "right" }}>
						<Button variant="contained" type="submit" sx={{ backgroundColor: "#222A45", marginTop: "1.5rem" }}>
							<Span sx={{ textTransform: "capitalize" }}>Submit Donation</Span>
						</Button>
					</Box>
				</form>
			</Stack >
			<Snackbar
				open={showSuccess}
				autoHideDuration={6000}
				onClose={handleCloseSuccess}
				anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
			>
				<Alert
					onClose={handleCloseSuccess}
					severity="success"
					variant="filled"
					sx={{ width: '100%' }}
				>
					Thank you for your donation! Your contribution has been received successfully.
				</Alert>
			</Snackbar>
			<Snackbar
				open={showError}
				autoHideDuration={6000}
				onClose={handleCloseError}
				anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
			>
				<Alert
					onClose={handleCloseError}
					severity="error"
					variant="filled"
					sx={{ width: '100%' }}
				>
					Something went wrong. Please try again or contact support.
				</Alert>
			</Snackbar>
		</Container >
	);
};

export default DonationForm;