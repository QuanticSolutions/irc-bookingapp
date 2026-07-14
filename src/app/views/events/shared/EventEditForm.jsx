import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import {
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  FormHelperText
} from "@mui/material";
import FormControlLabel from "@mui/material/FormControlLabel";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { Span } from "app/components/Typography";
import moment from "moment-hijri";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { updateEvent, getEventDiscount, getPricingTiers, getVenues, getEvent, createPayments, isAuthenticated } from "../../../../api/Consumer";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" }
  }
}));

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
    date: moment(new Date()).format("DD-MM-YYYY"),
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
    paid: 0,
    speaker: "",
    people: "",
    amount: 0,
    reason: "",
    additionalAmount: 0,
    additionalReason: "",
  });
  const [error, setError] = useState(false);
  const [discounts, setDiscounts] = useState([]);
  const [tiers, setTiers] = useState([]);
  const [venues, setVenues] = useState([]);
  const [dateError, setDateError] = useState(false);
  // Add this derived value inside the component, before the return
  const totalPaid = Number(formData.payment1) + Number(formData.payment2) + Number(formData.payment3) + Number(formData.payment4);
  const remaining = Math.max(0, Number(formData.amount) - totalPaid);
  const isFullyPaid = remaining === 0;


  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => {
      let updatedData = { ...prevFormData, [name]: value };
      if (name === "eventType") {
        const tier_change = tiers.find(p => p.name === value);
        if (tier_change) {
          updatedData.amount = tier_change.price;
          updatedData.discount = "";
          setDiscounts((prevDiscounts) => {
            let updatedDiscounts = prevDiscounts;
            updatedDiscounts.map(
              discount => {
                discount.value = true;
              }
            )
            return updatedDiscounts;
          });
        }
      }
      else if (name == "discount") {
        const tier = tiers.find(p => p.name === updatedData.eventType);
        if (tier) {
          updatedData.amount = Number(tier.price) - Number(value);
        }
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

  const handleDateChange = (value) => {
    const name = "date";
    setFormData({ ...formData, [name]: value });
  }

  const handleDiscountChange = (event, index) => {
    const { checked } = event.target;
    setDiscounts((prevDiscounts) => {
      let updatedDiscounts = prevDiscounts;
      updatedDiscounts[index].value = checked;
      if (!updatedDiscounts[index].value) {
        setFormData(
          (prevFormData) => {
            let updatedData = { ...prevFormData }
            updatedData.amount = Number(updatedData.amount) - Number(updatedDiscounts[index].discountPrice);
            return updatedData;
          }
        )
      }
      else {
        setFormData(
          (prevFormData) => {
            const updatedData = { ...prevFormData }
            updatedData.amount = Number(updatedData.amount) + Number(updatedDiscounts[index].discountPrice);
            return updatedData;
          }
        )
      }
      return updatedDiscounts;
    });
  }

  const validate = () => {
    const discountValue = Number(formData.discount) || 0;

    if (discountValue > 0) {
      if (!formData.ref || !formData.reason) {
        setError(true);
        return false;
      }
    }

    setError(false);
    return true;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const isValid = validate();
    if (formData.date == "") {
      setDateError(true);
      return;
    }
    if (isValid) {
      const id = localStorage.getItem("Event Id");
      setFormData(
        (prevEvent) => {
          const updatedEvent = prevEvent;
          updatedEvent.title = updatedEvent.eventType + "-" + updatedEvent.name;
          return updatedEvent
        }
      )
      updateEvent(id, { newEvent: formData, discounts }).then(() => window.location.href = "/events");
    }
  };

  useEffect(() => {
    if (!isAuthenticated()) {
      window.location.href = "/session/signin";
    }
    getEvent(localStorage.getItem("Event Id"))
      .then(
        event => {
          setFormData(
            () => {
              const updatedData = event;
              return updatedData
            }
          )
        });
    console.log(formData)
    getPricingTiers().then(setTiers);
    getEventDiscount(localStorage.getItem("Event Id")).then(setDiscounts);
    getVenues().then(setVenues);
  }, []);

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "Edit Event" }]} />
      </Box>
      <Stack spacing={1}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <SimpleCard title="Personal Information">
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }}>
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
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack spacing={3}>
                    <TextField label="CNIC" variant="outlined" fullWidth name="cnic" value={formData.cnic} onChange={handleChange} required />
                    <TextField label="Address" variant="outlined" fullWidth name="address" value={formData.address} onChange={handleChange} required />
                  </Stack>
                </Grid>
              </Grid>
            </SimpleCard>
            <SimpleCard title="Event Information">
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack spacing={3}>
                    <FormControl fullWidth>
                      <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Event Type</InputLabel>
                      <Select name="eventType" value={formData.eventType} onChange={handleChange} required>
                        {
                          tiers.map(
                            (tier, index) => (
                              <MenuItem value={tier.name} key={index}>{tier.name}</MenuItem>
                            )
                          )
                        }
                      </Select>
                    </FormControl>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <FormControl fullWidth error={dateError}>
                        <DatePicker
                          label="Select Date"
                          onChange={(date) => { handleDateChange(date) }}
                          onClick={() => setDateError(false)}
                          format="DD/MM/YYYY"
                          value={dayjs(formData.date)}
                          renderInput={(params) => <TextField {...params} fullWidth />}
                        />
                        {dateError && <FormHelperText>Field is required</FormHelperText>}
                      </FormControl>
                    </LocalizationProvider>
                    <TextField
                      label="Start Time"
                      variant="outlined"
                      type="time"
                      fullWidth
                      name="start"
                      margin="normal"
                      value={formData.start}
                      required
                      onChange={handleChange}
                      InputLabelProps={{ shrink: true }}
                    />
                    {
                      formData.eventType.includes('Majlis') &&
                      <TextField label="Speaker Name" variant="outlined" fullWidth name="speaker" type="text" value={formData.speaker} onChange={handleChange} required />
                    }
                  </Stack>
                </Grid>
                <Grid size={{ md: 6, xs: 12 }}>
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
                      label="No of People" variant="outlined" fullWidth name="people"
                      value={formData.people}
                      onChange={handleChange}
                      onKeyDown={(e) => {
                        if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
                          e.preventDefault()
                        }
                      }}
                      required
                    />

                    <TextField
                      label="End Time"
                      variant="outlined"
                      type="time"
                      fullWidth
                      name="end"
                      margin="normal"
                      value={formData.end}
                      onChange={handleChange}
                      InputLabelProps={{ shrink: true }}
                      required
                    />
                  </Stack>
                </Grid>
              </Grid>
            </SimpleCard>
            <SimpleCard title="Discounts">
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }} sx={{ mt: 1 }}>
                  <Stack>
                    <TextField
                      label="Discount In PKR"
                      variant="outlined"
                      fullWidth
                      name="discount"
                      type="text"
                      margin="normal"
                      value={formData.discount}
                      onKeyDown={(e) => {
                        if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
                          e.preventDefault()
                        }
                      }}
                      onChange={handleChange}
                      onFocus={() => setError(false)}
                    />
                    <TextField
                      label="Reference"
                      variant="outlined"
                      type="text"
                      fullWidth
                      name="ref"
                      margin="normal"
                      error={error}
                      helperText={error ? "Please Specify Reference for discount" : ""}
                      value={formData.ref}
                      onChange={handleChange}
                      onClick={() => setError(false)}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ md: 6, xs: 12 }} sx={{ mt: 1 }}>
                  <Stack>
                    <TextField
                      label="Reason"
                      variant="outlined"
                      type="text"
                      fullWidth
                      name="reason"
                      margin="normal"
                      error={error}
                      helperText={error ? "Please Specify Reason for discount" : ""}
                      value={formData.reason}
                      onChange={handleChange}
                      slotProps={{ inputLabel: { shrink: true } }}
                      onClick={() => setError(false)}
                    />
                    <TextField
                      label="Amount"
                      variant="outlined"
                      fullWidth
                      name="amount"
                      margin="normal"
                      value={Number(formData.amount) == 0 ? "" : Number(formData.amount)}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          '& fieldset': {
                            borderColor: 'rgba(0, 0, 0, 0.23)', // default border color
                            borderWidth: '1px',
                          },
                          '&:hover fieldset': {
                            borderColor: 'rgba(0, 0, 0, 0.23)', // prevent hover change
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: 'rgba(0, 0, 0, 0.23)', // prevent focus change
                            borderWidth: '1px',
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: 'rgba(0, 0, 0, 0.6)', // default label color
                        },
                      }}
                      required
                      slotProps={{
                        input: { readOnly: formData.eventType != "other" && true },
                        inputLabel: { shrink: true },
                      }}
                    />
                    {/* <p>Extra Discounts</p>
                    <Box display="flex" gap={4} marginBottom={2}>
                      {discounts.map((d, index) => (
                        <FormControlLabel
                          key={index}
                          control={
                            <Checkbox
                              checked={d.value}
                              onChange={(event) => handleDiscountChange(event, index)}
                              name={d.discountName}
                              color="#222A45"
                            />
                          }
                          label={d.discountName}
                        />
                      ))}
                    </Box> */}
                  </Stack>
                </Grid>
              </Grid>
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack>
                    {/* <TextField
                      label="Amount"
                      variant="outlined"
                      fullWidth
                      name="amount"
                      margin="normal"
                      	sx={{
												'& .MuiOutlinedInput-root': {
													'& fieldset': {
														borderColor: 'rgba(0, 0, 0, 0.23)', // default border color
														borderWidth: '1px',
													},
													'&:hover fieldset': {
														borderColor: 'rgba(0, 0, 0, 0.23)', // prevent hover change
													},
													'&.Mui-focused fieldset': {
														borderColor: 'rgba(0, 0, 0, 0.23)', // prevent focus change
														borderWidth: '1px',
													},
												},
												'& .MuiInputLabel-root.Mui-focused': {
													color: 'rgba(0, 0, 0, 0.6)', // default label color
												},
											}} 
                      value={Number(formData.amount) == 0 ? "" : Number(formData.amount)}
                      required
                      slotProps={{
                        input: { readOnly: formData.eventType != "other" && true },
                        inputLabel: { shrink: true },
                      }}
                    /> */}
                    <TextField
                      label="Paid"
                      variant="outlined"
                      fullWidth
                      name="paid"
                      margin="normal"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          '& fieldset': {
                            borderColor: 'rgba(0, 0, 0, 0.23)', // default border color
                            borderWidth: '1px',
                          },
                          '&:hover fieldset': {
                            borderColor: 'rgba(0, 0, 0, 0.23)', // prevent hover change
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: 'rgba(0, 0, 0, 0.23)', // prevent focus change
                            borderWidth: '1px',
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: 'rgba(0, 0, 0, 0.6)', // default label color
                        },
                      }}
                      value={Number(formData.payment1) + Number(formData.payment2) + Number(formData.payment3) + Number(formData.payment4) == 0 ? "" : Number(formData.payment1) + Number(formData.payment2) + Number(formData.payment3) + Number(formData.payment4)}
                      required
                      slotProps={{
                        input: { readOnly: formData.eventType != "other" && true },
                        inputLabel: { shrink: true },
                      }}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack>
                    <TextField
                      label="Remaining"
                      variant="outlined"
                      fullWidth
                      name="remaining"
                      margin="normal"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          '& fieldset': {
                            borderColor: 'rgba(0, 0, 0, 0.23)', // default border color
                            borderWidth: '1px',
                          },
                          '&:hover fieldset': {
                            borderColor: 'rgba(0, 0, 0, 0.23)', // prevent hover change
                          },
                          '&.Mui-focused fieldset': {
                            borderColor: 'rgba(0, 0, 0, 0.23)', // prevent focus change
                            borderWidth: '1px',
                          },
                        },
                        '& .MuiInputLabel-root.Mui-focused': {
                          color: 'rgba(0, 0, 0, 0.6)', // default label color
                        },
                      }}
                      value={Number(formData.amount) - (Number(formData.payment1) + Number(formData.payment2) + Number(formData.payment3) + Number(formData.payment4)) == 0 ? "" : Number(formData.amount) - (Number(formData.payment1) + Number(formData.payment2) + Number(formData.payment3) + Number(formData.payment4))}
                      required
                      slotProps={{
                        input: { readOnly: formData.eventType != "other" && true },
                        inputLabel: { shrink: true },
                      }}
                    />
                  </Stack>
                </Grid>
              </Grid>
            </SimpleCard>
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
            <SimpleCard title="Payments">
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }}>
                  <p>Payment 1</p>
                  <FormControl fullWidth>
                    <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Payment Type 1</InputLabel>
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
                  <FormControl sx={{ marginTop: "0.8rem" }} fullWidth>
                    <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Payment Method</InputLabel>
                    <Select name="paymentMethod1" value={formData.paymentMethod1} slotProps={{ inputLabel: { shrink: true } }} onChange={handleChange}>
                      <MenuItem value="Online">Online</MenuItem>
                      <MenuItem value="Cash">Cash</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    label="Payment Amount 1"
                    variant="outlined"
                    fullWidth
                     disabled={isFullyPaid && !formData.payment1}
                    name="payment1"
                    margin="normal"
                    value={formData.payment1 == 0 ? "" : formData.payment1}
                    onChange={handleChange}
                    onKeyDown={(e) => {
                      if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
                        e.preventDefault()
                      }
                    }}
                  />
                </Grid>
                <Grid size={{ md: 6, xs: 12 }}>
                  <p>Payment 2</p>
                  <FormControl fullWidth>
                    <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Payment Type 2</InputLabel>
                    <Select
                      name="paymentType2"
                      value={formData.paymentType2}
                      onChange={handleChange}
                    >
                      <MenuItem value="advance">Advance</MenuItem>
                      <MenuItem value="full">Full</MenuItem>
                      <MenuItem value="partial">Partial</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControl sx={{ marginTop: "0.8rem" }} fullWidth>
                    <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Payment Method</InputLabel>
                    <Select name="paymentMethod2" value={formData.paymentMethod2} slotProps={{ inputLabel: { shrink: true } }} onChange={handleChange}>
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
                    margin="normal"
                    value={formData.payment2 == 0 ? "" : formData.payment2}
                    onChange={handleChange}
                    onKeyDown={(e) => {
                      if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
                        e.preventDefault()
                      }
                    }}
                  />
                </Grid>
              </Grid>
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }}>
                  <p>Payment 3</p>

                  <FormControl fullWidth>
                    <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Payment Type 3</InputLabel>
                    <Select
                      name="paymentType3"
                      value={formData.paymentType3}
                      onChange={handleChange}
                    >
                      <MenuItem value="advance">Advance</MenuItem>
                      <MenuItem value="full">Full</MenuItem>
                      <MenuItem value="partial">Partial</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControl sx={{ marginTop: "0.8rem" }} fullWidth>
                    <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Payment Method</InputLabel>
                    <Select name="paymentMethod3" value={formData.paymentMethod3} slotProps={{ inputLabel: { shrink: true } }} onChange={handleChange}>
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
                    margin="normal"
                    value={formData.payment3 == 0 ? "" : formData.payment3}
                    onChange={handleChange}
                    onKeyDown={(e) => {
                      if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
                        e.preventDefault()
                      }
                    }}
                  />
                </Grid>
                <Grid size={{ md: 6, xs: 12 }}>
                  <p>Payment 4</p>
                  <FormControl fullWidth>
                    <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Payment Type 4</InputLabel>
                    <Select
                      name="paymentType4"
                      value={formData.paymentType4}
                      onChange={handleChange}
                    >
                      <MenuItem value="advance">Advance</MenuItem>
                      <MenuItem value="full">Full</MenuItem>
                      <MenuItem value="partial">Partial</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControl sx={{ marginTop: "0.8rem" }} fullWidth>
                    <InputLabel sx={{ backgroundColor: "#fff", padding: "0.1rem" }}>Payment Method</InputLabel>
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
                    margin="normal"
                    value={formData.payment4 == 0 ? "" : formData.payment4}
                    onChange={handleChange}
                    onKeyDown={(e) => {
                      if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
                        e.preventDefault()
                      }
                    }}
                  />
                </Grid>
              </Grid>
            </SimpleCard>
          </Grid>
          <Box sx={{ width: "100%", display: "flex", justifyContent: "right" }}>
            <Button variant="contained" type="submit" sx={{ backgroundColor: "#222A45", marginTop: "1.5rem" }}>
              <Span sx={{ textTransform: "capitalize" }}>Submit</Span>
            </Button>
          </Box>
        </form>
      </Stack >
    </Container >
  );
};

export default EventForm;

