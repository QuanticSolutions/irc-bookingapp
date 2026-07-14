import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { Span } from "app/components/Typography";
import { updateDiscount, getDiscount, getRole, isAuthenticated } from "../../../../api/Consumer";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" }
  }
}));

const DiscountForm = () => {

  const [discountName, setDiscountName] = useState('');
  const [discountPrice, setDiscountPrice] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const id = localStorage.getItem("Discount Id");
    updateDiscount(id, { discountName, discountPrice }).then(discount => window.location.href = "/discounts");
  };

  useEffect(
    () => {
      if (getRole() != "Admin") {
        window.location.href = "/*";
      }
      if (!isAuthenticated()) {
        window.location.href = "/session/signin";

      }
      getDiscount(localStorage.getItem("Discount Id"))
        .then(
          discount => {
            setDiscountName(discount.discountName);
            setDiscountPrice(discount.discountPrice);
          }
        )
    },
    []
  )

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "Edit Discount" }]} />
      </Box>
      <Stack spacing={3}>
        <SimpleCard title="Discount Form">
          <div>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={6}>
                <Grid size={{ md: 6, xs: 12 }} sx={{ my: 2 }}>
                  <Stack spacing={3}>
                    <TextField
                      label="Discount Name"
                      variant="outlined"
                      fullWidth
                      name="discountName"
                      placeholder="Enter Discount Name"
                      margin="normal"
                      value={discountName}
                      onChange={(e) => setDiscountName(e.target.value)}
                      required
                    />
                    <TextField
                      label="Discount Price"
                      variant="outlined"
                      fullWidth
                      name="discountName"
                      placeholder="Enter Discount Price"
                      margin="normal"
                      value={discountPrice}
                      onChange={(e) => setDiscountPrice(e.target.value)}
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

export default DiscountForm;
