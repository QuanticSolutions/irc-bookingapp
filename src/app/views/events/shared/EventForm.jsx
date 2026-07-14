import React, { useState, useEffect } from "react";
import {
	Button,
	Checkbox,
	MenuItem,
	Select,
	InputLabel,
	FormControl,
	FormHelperText,
	Alert,
	Snackbar,
	FormControlLabel,
	TextField,
	Stack,
	Box,
	styled,
	Grid, // Using standard Grid instead of Grid2
} from "@mui/material";
import { isAuthenticated, getPricingTiers, getDiscounts, getVenues, getUsers, getEvents, createEvent, createNotification } from "../../../../api/Consumer";

// Using dayjs as a standard date library, replacing moment-hijri
import dayjs from 'dayjs';
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";


const Container = styled("div")(({ theme }) => ({
	margin: "30px",
	[theme.breakpoints.down("sm")]: { margin: "16px" },
	"& .breadcrumb": {
		marginBottom: "30px",
		[theme.breakpoints.down("sm")]: { marginBottom: "16px" }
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
	<Grid xs={12} sx={{ marginBottom: 3, padding: 2, border: '1px solid #ccc', borderRadius: '8px' }}>
		<h4 style={{ margin: '0 0 16px 0', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>{title}</h4>
		{children}
	</Grid>
);

const Span = styled('span')({}); // Mocking Span


const EventForm = () => {
	const [formData, setFormData] = useState({
		invoice: "",
		name: "",
		email: "",
		title: "",
		number: "",
		eventType: "",
		location: "",
		discount: "",
		ref: "",
		address: "",
		cnic: "",
		date: null, // Should be dayjs object or null
		created_by: "",
		start: "",
		end: "",
		payment1: 0,
		payment2: 0,
		payment3: 0,
		payment4: 0,
		paymentMethod1: "",
		paymentMethod2: "",
		paymentMethod3: "",
		paymentMethod4: "",
		paymentType1: "",
		paymentType2: "",
		paymentType3: "",
		paymentType4: "",
		// NEW TRANSACTION ID FIELDS
		transaction_id1: "",
		transaction_id2: "",
		transaction_id3: "",
		transaction_id4: "",
		speaker: "",
		people: "",
		amount: 0,
		reason: "",
		additionalAmount: 0,
		additionalReason: ""
	});
	const [events, setEvents] = useState([]);
	const [error, setError] = useState(false);
	const [discounts, setDiscounts] = useState([]);
	const [tiers, setTiers] = useState([]);
	const [venues, setVenues] = useState([]);
	const [dateError, setDateError] = useState(false);
	const [conflictError, setConflictError] = useState("");
	const [showConflictError, setShowConflictError] = useState(false);
	const totalPaid = Number(formData.payment1) + Number(formData.payment2) + Number(formData.payment3) + Number(formData.payment4);
	const remaining = Math.max(0, Number(formData.amount) - totalPaid);
	const isFullyPaid = remaining === 0;

	const handleChange = (event) => {
		const { name, value } = event.target;
		setFormData((prevFormData) => {
			let updatedData = { ...prevFormData, [name]: value };

			// Clear Transaction ID if payment method is changed from Online
			if (name.startsWith("paymentMethod") && value !== "Online") {
				const idNumber = name.replace('paymentMethod', '');
				const transactionIdKey = `transaction_id${idNumber}`;
				updatedData[transactionIdKey] = "";
			}

			// Clear payment amount if payment type is changed
			if (name.startsWith("paymentType")) {
				const idNumber = name.replace('paymentType', '');
				const paymentKey = `payment${idNumber}`;
				updatedData[paymentKey] = 0;
			}

			// Event Type logic
			if (name === "eventType") {
				const tier_change = tiers.find(p => p.name === value);
				if (tier_change) {
					updatedData.amount = tier_change.price;
					updatedData.discount = "";
					// Reset discounts (using map for proper state update)
					setDiscounts(prevDiscounts => prevDiscounts.map(d => ({ ...d, value: true })));
				}
			}
			// Discount logic
			else if (name === "discount") {
				const tier = tiers.find(p => p.name === updatedData.eventType);
				const price = tier ? Number(tier.price) : 0;
				updatedData.amount = Math.max(0, price - Number(value));
			}
			else if (name === "additionalAmount") {
				const tier = tiers.find(p => p.name === updatedData.eventType);
				const basePrice = tier ? Number(tier.price) : Number(prevFormData.amount) || 0;
				const discountVal = Number(updatedData.discount) || 0;
				const additionalVal = Number(updatedData.additionalAmount) || 0;
				updatedData.amount = Math.max(0, basePrice - discountVal + additionalVal);
			}
			return updatedData;
		});
	};

	const handleDateChange = (date) => {
		setFormData({ ...formData, date: date });
	}

	const convertTimeToMinutes = (timeString) => {
		if (!timeString) return 0;
		const [hours, minutes] = timeString.split(':').map(Number);
		return hours * 60 + minutes;
	};

	const checkEventConflict = () => {
		// Use dayjs for date formatting
		if (!formData.date || !formData.start || !formData.end || !formData.location) {
			return { conflict: false };
		}

		const selectedDate = formData.date.format('YYYY-MM-DD');
		const selectedStartTime = formData.start;
		const selectedEndTime = formData.end;
		const selectedVenue = formData.location;

		for (let existingEvent of events) {
			// Ensure existing date is parsed correctly (assuming it's a date string)
			const existingDate = dayjs(existingEvent.date).format('YYYY-MM-DD');
			const existingStartTime = existingEvent.start;
			const existingEndTime = existingEvent.end;
			const existingVenue = existingEvent.location;

			if (selectedDate === existingDate && selectedVenue === existingVenue) {
				const selectedStartMinutes = convertTimeToMinutes(selectedStartTime);
				const selectedEndMinutes = convertTimeToMinutes(selectedEndTime);
				const existingStartMinutes = convertTimeToMinutes(existingStartTime);
				const existingEndMinutes = convertTimeToMinutes(existingEndTime);

				const hasOverlap = (
					(selectedStartMinutes >= existingStartMinutes && selectedStartMinutes < existingEndMinutes) ||
					(selectedEndMinutes > existingStartMinutes && selectedEndMinutes <= existingEndMinutes) ||
					(selectedStartMinutes <= existingStartMinutes && selectedEndMinutes >= existingEndMinutes)
				);

				if (hasOverlap) {
					return {
						conflict: true,
						message: `Event conflict detected! There is already an event "${existingEvent.title}" scheduled at ${selectedVenue} on ${selectedDate} from ${selectedStartTime} to ${existingEndTime}.`
					};
				}
			}
		}

		return { conflict: false };
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		const isValid = validate();

		if (!formData.date) {
			setDateError(true);
			return;
		}

		const conflictCheck = checkEventConflict();
		if (conflictCheck.conflict) {
			setConflictError(conflictCheck.message);
			setShowConflictError(true);
			return;
		}

		if (isValid) {
			const finalFormData = {
				...formData,
				title: formData.eventType + "-" + formData.name,
				date: formData.date.format('YYYY-MM-DD') // Format date for API
			};

			createEvent({ newEvent: finalFormData, discounts })
				.then(
					(res) => {
						// This mock logic is not robust but keeps structure
						createNotification({ event_id: res.id, created_by: "MockUser" })
						setTimeout(() => {
							// In a real app, this would be navigation
							// console.log("Navigation to /events mock");
							window.location.href = "/events";
						}, 1000);
					}
				).catch(error => console.error("Event creation failed:", error));
		}
	};

	const validate = () => {
		const discountValue = Number(formData.discount) || 0;

		if (discountValue > 0) {
			if (!formData.ref || !formData.reason) {
				setError(true);
				return false;
			}
		}

		// Additional validation for online payment: require transaction ID
		for (let i = 1; i <= 4; i++) {
			if (formData[`paymentMethod${i}`] === 'Online' && !formData[`transaction_id${i}`]) {
				alert(`Transaction ID ${i} is required for online payment.`); // Using mock alert here
				return false;
			}
		}

		setError(false);
		return true;
	}

	const handlePaymentChange = (value, index) => {
		const val = Number(value) || 0;

		const paymentKeys = ["payment1", "payment2", "payment3", "payment4"];
		const totalAmount = Number(formData.amount) || 0;

		// Convert current formData values into array
		const updated = paymentKeys.map((key) => Number(formData[key]) || 0);

		// Only restrict payment 1–3
		if (index < 3) {
			const usedBefore = updated.slice(0, index).reduce((sum, n) => sum + n, 0);
			const maxAllowed = totalAmount - usedBefore;

			updated[index] = val > maxAllowed ? maxAllowed : val;

			// Fix subsequent payments (2 or 3)
			let used = usedBefore + updated[index];
			for (let i = index + 1; i < 3; i++) {
				const remaining = totalAmount - used;
				if (updated[i] > remaining) updated[i] = remaining;
				used += updated[i];
			}
		}

		// Only auto-calculate payment4 if ALL first 3 payments are > 0
		const allThreeFilled =
			updated[0] > 0 && updated[1] > 0 && updated[2] > 0;

		if (allThreeFilled) {
			const sumFirstThree = updated[0] + updated[1] + updated[2];
			updated[3] = Math.max(totalAmount - sumFirstThree, 0);
		} else {
			// Otherwise do NOT auto-calc — keep whatever user had before
			updated[3] = Number(formData.payment4) || 0;
		}

		// Update formData
		const newFormData = { ...formData };
		paymentKeys.forEach((key, i) => {
			newFormData[key] = updated[i];
		});

		setFormData(newFormData);
	};

	const handleCloseConflictError = () => {
		setShowConflictError(false);
	};

	useEffect(() => {
		if (!isAuthenticated()) {
			// In a real app, this would redirect: window.location.href = "/session/signin";
			console.log("User not authenticated mock.");
		}
		getPricingTiers().then(setTiers);
		getDiscounts().then(setDiscounts);
		getVenues().then(setVenues);
		getUsers(); // Just call to mock
		getEvents().then(setEvents);
	}, []);

	return (
		<Container>
			<Box className="breadcrumb">
				<Breadcrumb routeSegments={[{ name: "Add Event" }]} />
			</Box>
			<Stack spacing={1}>
				<form onSubmit={handleSubmit}>
					<Grid container spacing={2}>

						{/* PERSONAL INFORMATION */}
						<SimpleCard title="Personal Information">
							<Grid container spacing={2} sx={{ mt: 1 }}>
								<Grid item xs={12} md={6}>
									<Stack spacing={3}>
										<TextField label="Registerer Name" variant="outlined" fullWidth name="name" value={formData.name} onChange={handleChange} inputProps={{ maxLength: 21 }} required />
										<TextField label="Email" variant="outlined" fullWidth name="email" type="email" value={formData.email} onChange={handleChange} />
										<TextField label="Phone Number" variant="outlined" fullWidth name="number" value={formData.number} onChange={handleChange}
											onKeyDown={(e) => {
												if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
													e.preventDefault()
												}
											}} required />
									</Stack>
								</Grid>
								<Grid item xs={12} md={6}>
									<Stack spacing={3}>
										<TextField label="CNIC" variant="outlined" fullWidth name="cnic" value={formData.cnic} onChange={handleChange} required />
										<TextField label="Address" variant="outlined" fullWidth name="address" value={formData.address} onChange={handleChange} required />
									</Stack>
								</Grid>
							</Grid>
						</SimpleCard>

						{/* EVENT INFORMATION */}
						<SimpleCard title="Event Information">
							<Grid container spacing={2} sx={{ mt: 1 }}>
								<Grid item xs={12} md={6}>
									<Stack spacing={3}>
										<FormControl fullWidth>
											<InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Event Type</InputLabel>
											<Select
												name="eventType"
												value={formData.eventType}
												onChange={handleChange}
												required
											>
												{
													tiers.map(
														(tier, index) => (
															<MenuItem value={tier.name} key={index}>{tier.name}</MenuItem>
														)
													)
												}
											</Select>
										</FormControl>
										<TextField
											label="Start Time"
											variant="outlined"
											type="time"
											fullWidth
											name="start"
											required
											onChange={handleChange}
											InputLabelProps={{ shrink: true }}
										/>
										<LocalizationProvider dateAdapter={AdapterDayjs}>
											<FormControl fullWidth error={dateError}>
												<DatePicker
													label="Select Date"
													value={formData.date}
													onChange={handleDateChange}
													onClick={() => setDateError(false)}
													format="DD/MM/YYYY"
													renderInput={(params) => <TextField {...params} fullWidth />}
												/>
												{dateError && <FormHelperText>Field is required</FormHelperText>}
											</FormControl>
										</LocalizationProvider>
										{
											formData.eventType.includes('Majlis') &&
											<TextField label="Speaker Name" variant="outlined" fullWidth name="speaker" type="text" value={formData.speaker} onChange={handleChange} required />
										}
									</Stack>
								</Grid>
								<Grid item xs={12} md={6}>
									<Stack spacing={3}>
										<FormControl fullWidth>
											<InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Venue</InputLabel>
											<Select name="location" value={formData.location} onChange={handleChange} required>
												{
													venues.map(
														(venue, index) => (
															<MenuItem value={venue.venue} key={index}>{venue.venue}</MenuItem>
														)
													)
												}
											</Select>
										</FormControl>
										<TextField
											label="End Time"
											variant="outlined"
											type="time"
											fullWidth
											name="end"
											value={formData.end}
											onChange={handleChange}
											InputLabelProps={{ shrink: true }}
											required
										/>
										<TextField
											label="No of People"
											variant="outlined"
											fullWidth name="people"
											value={formData.people}
											onChange={handleChange}
											onKeyDown={(e) => {
												if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
													e.preventDefault()
												}
											}}
											required />
									</Stack>
								</Grid>
							</Grid>
						</SimpleCard>

						{/* DISCOUNTS AND AMOUNTS */}
						<SimpleCard title="Discounts and Totals">
							<Grid container spacing={2} sx={{ mt: 1 }}>
								<Grid item xs={12} md={6}>
									<Stack spacing={3}>
										<TextField
											label="Discount In PKR"
											variant="outlined"
											fullWidth
											name="discount"
											type="text"
											value={formData.discount}
											onChange={handleChange}
											onFocus={() => setError(false)}
											onKeyDown={(e) => {
												if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
													e.preventDefault()
												}
											}}
										/>
										<TextField
											label="Reference"
											variant="outlined"
											type="text"
											fullWidth
											name="ref"
											error={error}
											helperText={error ? "Please Specify Reference for discount" : ""}
											value={formData.ref}
											onChange={handleChange}
											onClick={() => setError(false)}
										/>
										<TextField
											label="Paid"
											variant="outlined"
											fullWidth
											name="paid"
											value={Number(formData.payment1) + Number(formData.payment2) + Number(formData.payment3) + Number(formData.payment4) || ""}
											required
											InputProps={{ readOnly: true }}
										/>
									</Stack>
								</Grid>
								<Grid item xs={12} md={6}>
									<Stack spacing={3}>
										<TextField
											label="Reason"
											variant="outlined"
											type="text"
											fullWidth
											name="reason"
											error={error}
											helperText={error ? "Please Specify Reason for discount" : ""}
											value={formData.reason}
											onChange={handleChange}
											onClick={() => setError(false)}
										/>
										<TextField
											label="Amount"
											variant="outlined"
											fullWidth
											name="amount"
											value={Number(formData.amount) || ""}
											required
											InputProps={{ readOnly: formData.eventType !== "other" }}
										/>
										<TextField
											label="Remaining"
											variant="outlined"
											fullWidth
											name="remaining"
											value={Math.max(0, Number(formData.amount) - (Number(formData.payment1) + Number(formData.payment2) + Number(formData.payment3) + Number(formData.payment4))) || ""}
											required
											InputProps={{ readOnly: true }}
										/>
									</Stack>
								</Grid>
							</Grid>
						</SimpleCard>

						{/* ADDITIONAL CHARGES */}
						<SimpleCard title="Additional Charges">
							<Grid container spacing={2} sx={{ mt: 1 }}>
								<Grid item xs={12} md={6}>
									<Stack spacing={3}>
										<TextField
											label="Additional Amount (PKR)"
											variant="outlined"
											fullWidth
											name="additionalAmount"
											type="text"
											value={formData.additionalAmount || ""}
											onChange={handleChange}
											onKeyDown={(e) => {
												if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
													e.preventDefault()
												}
											}}
										/>
									</Stack>
								</Grid>
								<Grid item xs={12} md={6}>
									<Stack spacing={3}>
										<TextField
											label="Additional Reason"
											variant="outlined"
											fullWidth
											name="additionalReason"
											value={formData.additionalReason}
											onChange={handleChange}
										/>
									</Stack>
								</Grid>
							</Grid>
						</SimpleCard>

						{/* PAYMENTS */}
						<SimpleCard title="Payments">
							<Grid container spacing={2} sx={{ mt: 1 }}>
								{/* Payment 1 */}
								<Grid item xs={12} md={6}>
									<Stack spacing={2}>
										<p>Payment 1</p>
										<FormControl fullWidth>
											<InputLabel>Payment Type 1</InputLabel>
											<Select
												name="paymentType1"
												value={formData.paymentType1}
												onChange={handleChange}
											>
												<MenuItem value="advance">Advance</MenuItem>
												<MenuItem value="full">Full</MenuItem>
												<MenuItem value="partial">Partial</MenuItem>
											</Select>
										</FormControl>
										<FormControl fullWidth>
											<InputLabel>Payment Method 1</InputLabel>
											<Select name="paymentMethod1" value={formData.paymentMethod1} onChange={handleChange}>
												<MenuItem value="Online">Online</MenuItem>
												<MenuItem value="Cash">Cash</MenuItem>
											</Select>
										</FormControl>
										<TextField
											label="Payment Amount 1"
											variant="outlined"
											fullWidth
											name="payment1"
											disabled={isFullyPaid && !formData.payment1}
											value={formData.payment1 || ""}
											onChange={(e) => handlePaymentChange(e.target.value, 0)}
											onKeyDown={(e) => {
												if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
													e.preventDefault()
												}
											}}
										/>
										{/* CONDITIONAL TRANSACTION ID 1 */}
										{formData.paymentMethod1 === 'Online' && (
											<TextField
												label="Transaction ID 1"
												variant="outlined"
												fullWidth
												name="transaction_id1"
												value={formData.transaction_id1}
												onChange={handleChange}
												required
											/>
										)}
									</Stack>
								</Grid>

								{/* Payment 2 */}
								<Grid item xs={12} md={6}>
									<Stack spacing={2}>
										<p>Payment 2</p>
										<FormControl fullWidth>
											<InputLabel>Payment Type 2</InputLabel>
											<Select
												name="paymentType2"
												value={formData.paymentType2}
												onChange={handleChange}
											>
												<MenuItem value="full">Full</MenuItem>
												<MenuItem value="partial">Partial</MenuItem>
											</Select>
										</FormControl>
										<FormControl fullWidth>
											<InputLabel>Payment Method 2</InputLabel>
											<Select name="paymentMethod2" value={formData.paymentMethod2} onChange={handleChange}>
												<MenuItem value="Online">Online</MenuItem>
												<MenuItem value="Cash">Cash</MenuItem>
											</Select>
										</FormControl>
										<TextField
											label="Payment Amount 2"
											variant="outlined"
											fullWidth
											name="payment2"
											disabled={isFullyPaid && !formData.payment2}
											value={formData.payment2 || ""}
											onChange={(e) => handlePaymentChange(e.target.value, 1)}
											onKeyDown={(e) => {
												if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
													e.preventDefault()
												}
											}}
										/>
										{/* CONDITIONAL TRANSACTION ID 2 */}
										{formData.paymentMethod2 === 'Online' && (
											<TextField
												label="Transaction ID 2"
												variant="outlined"
												fullWidth
												name="transaction_id2"
												value={formData.transaction_id2}
												onChange={handleChange}
												required
											/>
										)}
									</Stack>
								</Grid>

								{/* Payment 3 */}
								<Grid item xs={12} md={6}>
									<Stack spacing={2}>
										<p>Payment 3</p>
										<FormControl fullWidth>
											<InputLabel>Payment Type 3</InputLabel>
											<Select
												name="paymentType3"
												value={formData.paymentType3}
												onChange={handleChange}
											>
												<MenuItem value="full">Full</MenuItem>
												<MenuItem value="partial">Partial</MenuItem>
											</Select>
										</FormControl>
										<FormControl fullWidth>
											<InputLabel>Payment Method 3</InputLabel>
											<Select name="paymentMethod3" value={formData.paymentMethod3} onChange={handleChange}>
												<MenuItem value="Online">Online</MenuItem>
												<MenuItem value="Cash">Cash</MenuItem>
											</Select>
										</FormControl>
										<TextField
											label="Payment Amount 3"
											variant="outlined"
											disabled={isFullyPaid && !formData.payment3}
											fullWidth
											name="payment3"
											value={formData.payment3 || ""}
											onChange={(e) => handlePaymentChange(e.target.value, 2)}
											onKeyDown={(e) => {
												if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
													e.preventDefault()
												}
											}}
										/>
										{/* CONDITIONAL TRANSACTION ID 3 */}
										{formData.paymentMethod3 === 'Online' && (
											<TextField
												label="Transaction ID 3"
												variant="outlined"
												fullWidth
												name="transaction_id3"
												value={formData.transaction_id3}
												onChange={handleChange}
												required
											/>
										)}
									</Stack>
								</Grid>

								{/* Payment 4 */}
								<Grid item xs={12} md={6}>
									<Stack spacing={2}>
										<p>Payment 4</p>
										<FormControl fullWidth>
											<InputLabel>Payment Type 4</InputLabel>
											<Select
												name="paymentType4"
												value={formData.paymentType4}
												onChange={handleChange}
											>
												<MenuItem value="full">Full</MenuItem>
												<MenuItem value="partial">Partial</MenuItem>
											</Select>
										</FormControl>
										<FormControl fullWidth>
											<InputLabel>Payment Method 4</InputLabel>
											<Select name="paymentMethod4" value={formData.paymentMethod4} onChange={handleChange}>
												<MenuItem value="Online">Online</MenuItem>
												<MenuItem value="Cash">Cash</MenuItem>
											</Select>
										</FormControl>
										<TextField
											label="Payment Amount 4"
											variant="outlined"
											fullWidth
											name="payment4"
											disabled={isFullyPaid && !formData.payment4}
											value={formData.payment4 || ""}
											onChange={(e) => handlePaymentChange(e.target.value, 3)}
											onKeyDown={(e) => {
												if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
													e.preventDefault()
												}
											}}
										/>
										{/* CONDITIONAL TRANSACTION ID 4 */}
										{formData.paymentMethod4 === 'Online' && (
											<TextField
												label="Transaction ID 4"
												variant="outlined"
												fullWidth
												name="transaction_id4"
												value={formData.transaction_id4}
												onChange={handleChange}
												required
											/>
										)}
									</Stack>
								</Grid>
							</Grid>
						</SimpleCard>
					</Grid>
					<Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end" }}>
						<Button variant="contained" type="submit" sx={{ backgroundColor: "#222A45", marginTop: "1.5rem" }}>
							<Span sx={{ textTransform: "capitalize" }}>Submit</Span>
						</Button>
					</Box>
				</form>
			</Stack >
			<Snackbar
				open={showConflictError}
				autoHideDuration={8000}
				onClose={handleCloseConflictError}
				anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
			>
				<Alert
					onClose={handleCloseConflictError}
					severity="error"
					variant="filled"
					sx={{ width: '100%' }}
				>
					{conflictError}
				</Alert>
			</Snackbar>
		</Container >
	);
};

export default EventForm;