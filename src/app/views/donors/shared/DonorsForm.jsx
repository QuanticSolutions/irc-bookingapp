import { useState } from "react";
import Button from "@mui/material/Button";
import {
    Alert,
    Snackbar,
    TextField,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { Span } from "app/components/Typography";

// ✅ Import createDonor from your API
import { createDonor } from "../../../../api/Consumer";

const Container = styled("div")(({ theme }) => ({
    margin: "30px",
    [theme.breakpoints.down("sm")]: { margin: "16px" },
    "& .breadcrumb": {
        marginBottom: "30px",
        [theme.breakpoints.down("sm")]: { marginBottom: "16px" }
    }
}));

const DonorForm = () => {
    const [formData, setFormData] = useState({
        name: "",
    });

    const [error, setError] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [showError, setShowError] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const validate = () => {
        if (!formData.name) {
            setError(true);
            return false;
        }
        setError(false);
        return true;
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!validate()) return;
        createDonor(formData)
            .then(() => {
                setShowSuccess(true);
                setFormData({ name: "" });
            })
            .catch((error) => {
                console.log(error, formData)
                setShowError(true);
            });
    };

    return (
        <Container>
            <Box className="breadcrumb">
                <Breadcrumb routeSegments={[{ name: "Add Donor" }]} />
            </Box>

            <Stack spacing={1}>
                <form onSubmit={handleSubmit}>
                    <Grid container spacing={2}>
                        <SimpleCard title="Donor Information">
                            <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1 }}>
                                <Stack spacing={3}>
                                    <TextField
                                        label="Donation For"
                                        variant="outlined"
                                        fullWidth
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        error={error && !formData.name}
                                        helperText={error && !formData.name ? "Name is required" : ""}
                                        required
                                    />
                                </Stack>
                            </Grid>
                        </SimpleCard>
                    </Grid>

                    <Box sx={{ width: "100%", display: "flex", justifyContent: "right" }}>
                        <Button variant="contained" type="submit" sx={{ backgroundColor: "#222A45", marginTop: "1.5rem" }}>
                            <Span sx={{ textTransform: "capitalize" }}>Save Donor</Span>
                        </Button>
                    </Box>
                </form>
            </Stack>

            {/* Success Snackbar */}
            <Snackbar
                open={showSuccess}
                autoHideDuration={4000}
                onClose={() => setShowSuccess(false)}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
                <Alert
                    onClose={() => setShowSuccess(false)}
                    severity="success"
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    Donor saved successfully!
                </Alert>
            </Snackbar>

            {/* Error Snackbar */}
            <Snackbar
                open={showError}
                autoHideDuration={4000}
                onClose={() => setShowError(false)}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
                <Alert
                    onClose={() => setShowError(false)}
                    severity="error"
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    Something went wrong. Please try again.
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default DonorForm;
