import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { Span } from "app/components/Typography";
import { createDiscounts, getRole, isAuthenticated } from "../../../../api/Consumer";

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
  const [paymentMethod, setPaymentMethod] = useState(''); // "Online" or "Cash"
  const [transactionId, setTransactionId] = useState('');

    useEffect(
      () => {
        if (getRole() != "Admin") {
          window.location.href = "/*";
        }
        if (!isAuthenticated()) {
          window.location.href = "/session/signin";

        }
      },
      []
    )


  const handleSubmit = (event) => {
    event.preventDefault();
    if (paymentMethod === "Online" && !transactionId) {
      alert("Transaction ID is required for online payments.");
      return;
    }
    createDiscounts({ discountName, discountPrice, paymentMethod, transactionId })
      .then(discount => window.location.href = "/discounts")
  };

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "Add Discount" }]} />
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
                   <FormControl fullWidth>
                     <InputLabel sx={{ backgroundColor: "#fff", padding: "0 6px" }}>Payment Method</InputLabel>
                     <Select
                       value={paymentMethod}
                       label="Payment Method"
                       onChange={(e) => setPaymentMethod(e.target.value)}
                     >
                       <MenuItem value="Online">Online</MenuItem>
                       <MenuItem value="Cash">Cash</MenuItem>
                     </Select>
                   </FormControl>

                   {paymentMethod === "Online" && (
                     <TextField
                       label="Transaction ID"
                       variant="outlined"
                       fullWidth
                       name="transactionId"
                       placeholder="Enter Transaction ID"
                       margin="normal"
                       value={transactionId}
                       onChange={(e) => setTransactionId(e.target.value)}
                       required
                     />
                   )}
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
