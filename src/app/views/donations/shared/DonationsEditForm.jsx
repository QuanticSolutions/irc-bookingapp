import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { Span } from "app/components/Typography";

// ✅ Import your API functions
import { getDonor, updateDonor, isAuthenticated } from "../../../../api/Consumer";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const DonorsEditForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    cnic: "",
    notes: "",
  });

  const [error, setError] = useState(false);

  // --------------------------------------------------------------------------

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // --------------------------------------------------------------------------

  const validate = () => {
    if (!formData.name.trim()) return setError(true);
    if (!formData.phone.trim()) return setError(true);
    if (!formData.cnic.trim()) return setError(true);
    setError(false);
    return true;
  };

  // --------------------------------------------------------------------------

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) return;

    const id = localStorage.getItem("Donor Id");

    updateDonor(id, formData)
      .then(() => {
        window.location.href = "/donors";
      })
      .catch(() => setError(true));
  };

  // --------------------------------------------------------------------------

  useEffect(() => {
    if (!isAuthenticated()) {
      window.location.href = "/session/signin";
      return;
    }

    const id = localStorage.getItem("Donor Id");

    getDonor(id).then((donor) => {
      setFormData({
        name: donor.name || "",
        email: donor.email || "",
        phone: donor.phone || "",
        address: donor.address || "",
        cnic: donor.cnic || "",
        notes: donor.notes || "",
      });
    });
  }, []);

  // --------------------------------------------------------------------------

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "Edit Donor" }]} />
      </Box>

      <Stack spacing={1}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {/* -------- PERSONAL INFORMATION -------- */}
            <SimpleCard title="Donor Information">
              <Grid
                size={{ md: 12, xs: 12 }}
                sx={{
                  mt: 1,
                  display: "flex",
                  gap: "20px",
                  "@media (max-width:425px)": { flexWrap: "wrap" },
                }}
              >
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack spacing={3}>
                    <TextField
                      label="Name"
                      variant="outlined"
                      fullWidth
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      error={error && !formData.name}
                    />

                    <TextField
                      label="Email"
                      variant="outlined"
                      fullWidth
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                    />

                    <TextField
                      label="Phone Number"
                      variant="outlined"
                      fullWidth
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      error={error && !formData.phone}
                      onKeyDown={(e) => {
                        if (!/^\d$/.test(e.key) && e.key !== "Backspace") {
                          e.preventDefault();
                        }
                      }}
                    />
                  </Stack>
                </Grid>

                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack spacing={3}>
                    <TextField
                      label="CNIC"
                      variant="outlined"
                      fullWidth
                      name="cnic"
                      value={formData.cnic}
                      onChange={handleChange}
                      required
                      error={error && !formData.cnic}
                    />

                    <TextField
                      label="Address"
                      variant="outlined"
                      fullWidth
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                    />

                    <TextField
                      label="Notes (Optional)"
                      variant="outlined"
                      fullWidth
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      multiline
                      rows={3}
                    />
                  </Stack>
                </Grid>
              </Grid>
            </SimpleCard>
          </Grid>

          {/* -------- SUBMIT BUTTON -------- */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "right",
            }}
          >
            <Button
              variant="contained"
              type="submit"
              sx={{ backgroundColor: "#222A45", marginTop: "1.5rem" }}
            >
              <Span sx={{ textTransform: "capitalize" }}>Update Donor</Span>
            </Button>
          </Box>
        </form>
      </Stack>
    </Container>
  );
};

export default DonorsEditForm;
