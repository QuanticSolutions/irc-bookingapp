import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import {
    Alert,
    Snackbar,
    Select,
    FormControl,
    InputLabel,
    MenuItem
} from "@mui/material";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { Span } from "app/components/Typography";

import { createDonation, getDonors } from "../../../../api/Consumer";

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
        donor: "",
        first: "",
        last: "",
        cnic: "",
        phone: "",
        amount: 0,
        note: "",
        method: "",
        transaction_id: "" // added transaction id to state
    });

    const [donors, setDonors] = useState([]);

    const [error, setError] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [showError, setShowError] = useState(false);

    // Load donors list
    useEffect(() => {
        getDonors()
            .then((res) => setDonors(res))
            .catch(() => setDonors([]));
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;
        // if donation method changes away from online clear transaction id
        if (name === "method" && value !== "online") {
            setFormData((prev) => ({ ...prev, method: value, transaction_id: "" }));
            return;
        }
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const isValid = validate();
        if (isValid) {
            createDonation(formData)
                .then(() => {
                    setShowSuccess(true);
                })
                .catch(() => {
                    setShowError(true);
                });

            setFormData({
                donor: "",
                first: "",
                last: "",
                cnic: "",
                phone: "",
                amount: 0,
                note: "",
                method: "",
                transaction_id: ""
            });
        }
    };

    const validate = () => {
        if (
            !formData.donor ||
            !formData.first ||
            !formData.last ||
            !formData.phone ||
            !formData.amount
        ) {
            setError(true);
            return false;
        }

        // require transaction id when method is online
        if (formData.method === "online" && !formData.transaction_id) {
            setError(true);
            return false;
        }

        if (formData.amount <= 0) {
            setError(true);
            return false;
        }

        setError(false);
        return true;
    };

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

                        {/* Personal Info */}
                        <SimpleCard title="Personal Information">
                            <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>

                                {/* Left Side */}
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
                                            label="CNIC"
                                            variant="outlined"
                                            fullWidth
                                            name="cnic"
                                            type="text"
                                            value={formData.cnic}
                                            onChange={handleChange}

                                        />
                                    </Stack>
                                </Grid>

                                {/* Right Side */}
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

                        {/* Donation Info */}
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
                                            required
                                        />

                                        <FormControl fullWidth>
                                            <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>
                                                Donation Method
                                            </InputLabel>
                                            <Select
                                                name="method"
                                                value={formData.method}
                                                onChange={handleChange}
                                            >
                                                <MenuItem value="online">Online</MenuItem>
                                                <MenuItem value="cash">Cash</MenuItem>
                                            </Select>
                                        </FormControl>
                                        {formData.method === "online" && (
                                            <TextField
                                                label="Transaction ID"
                                                variant="outlined"
                                                fullWidth
                                                name="transaction_id"
                                                value={formData.transaction_id}
                                                onChange={handleChange}
                                                required
                                            />
                                        )}
                                        {/* NEW DONOR SELECT */}
                                        <FormControl fullWidth required error={error && !formData.donor}>
                                            <InputLabel>Donation For</InputLabel>
                                            <Select
                                                name="donor"
                                                value={formData.donor}
                                                label="Select Donation For"
                                                onChange={handleChange}
                                            >
                                                {donors.map((donor) => (
                                                    <MenuItem key={donor._id} value={donor.name}>
                                                        {donor.name}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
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
                                            placeholder="Any special instructions or dedication..."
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
            </Stack>

            {/* Success Snackbar */}
            <Snackbar
                open={showSuccess}
                autoHideDuration={6000}
                onClose={handleCloseSuccess}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert severity="success" variant="filled">Thank you for your donation!</Alert>
            </Snackbar>

            {/* Error Snackbar */}
            <Snackbar
                open={showError}
                autoHideDuration={6000}
                onClose={handleCloseError}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <Alert severity="error" variant="filled">Something went wrong.</Alert>
            </Snackbar>
        </Container>
    );
};

export default DonationForm;
