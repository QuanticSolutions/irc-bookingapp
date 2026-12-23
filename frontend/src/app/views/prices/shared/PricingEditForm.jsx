import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { Span } from "app/components/Typography";
import { updatePricingTier, getPricingTier, getRole, isAuthenticated } from "../../../../api/Consumer";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" }
  }
}));

const PricingForm = () => {

  const [addonName, setAddonName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const id = localStorage.getItem("Tier Id");
    updatePricingTier(id, { name: addonName, price }).then(tier => window.location.href = "/tiers")
  };

  useEffect(
    () => {
      if (getRole() != "Admin") {
        window.location.href = "/*";
      }
      if (!isAuthenticated()) {
        window.location.href = "/session/signin";

      }
      getPricingTier(localStorage.getItem("Tier Id"))
        .then(
          tier => {
            setAddonName(tier.name)
            setPrice(tier.price)
          }
        )
    },
    []
  )

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "Edit Prices" }]} />
      </Box>
      <Stack spacing={3}>
        <SimpleCard title="Price Form">
          <div>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={6}>
                <Grid size={{ md: 6, xs: 12 }} sx={{ my: 2 }}>
                  <Stack spacing={3}>
                    <TextField
                      label="Tier Name"
                      variant="outlined"
                      fullWidth
                      name="addonName"
                      placeholder="Enter Tier Name"
                      margin="normal"
                      value={addonName}
                      onChange={(e) => setAddonName(e.target.value)}
                      required
                    />
                    <TextField
                      label="Price"
                      variant="outlined"
                      fullWidth
                      name="price"
                      placeholder="Enter Price"
                      margin="normal"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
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
              <Button color="primary" variant="contained" type="submit" sx={{ backgroundColor: "#222A45", marginTop: "1.5rem" }}>
                <Span sx={{ textTransform: "capitalize" }}>Submit</Span>
              </Button>
            </form>
          </div>
        </SimpleCard>
      </Stack>
    </Container>
  );
};

export default PricingForm;
