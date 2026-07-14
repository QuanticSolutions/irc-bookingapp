import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { Span } from "app/components/Typography";
import { updateVenue, getVenue, getRole, isAuthenticated } from "../../../../api/Consumer";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" }
  }
}));

const VenueForm = () => {

  const [venueName, setVenueName] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const id = localStorage.getItem("Venue Id")
    console.log(id)
    updateVenue(id, { venue: venueName }).then(() => window.location.href = "/venues");
  };

  useEffect(
    () => {
      if (getRole() != "Admin") {
        window.location.href = "/*";
      }
      if (!isAuthenticated()) {
        window.location.href = "/session/signin";

      }
      getVenue(localStorage.getItem("Venue Id"))
        .then(
          venue => setVenueName(venue.venue)
        );
    },
    []
  )

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "Edit Venues" }]} />
      </Box>
      <Stack spacing={3}>
        <SimpleCard title="Venue Form">
          <div>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={6}>
                <Grid size={{ md: 6, xs: 12 }} sx={{ my: 2 }}>
                  <Stack spacing={3}>
                    <TextField
                      label="Venue Name"
                      variant="outlined"
                      fullWidth
                      name="venueName"
                      placeholder="Enter Venue Name"
                      margin="normal"
                      inputProps={{ maxLength: 21 }}
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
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

export default VenueForm;
