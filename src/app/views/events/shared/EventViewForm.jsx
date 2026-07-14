import { useState, useEffect } from "react";
import { MenuItem, Select, InputLabel, FormControl, FormControlLabel, Checkbox } from "@mui/material";
import Button from "@mui/material/Button";
import { Span } from "app/components/Typography";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid2";
import Stack from "@mui/material/Stack";
import { Box, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { PDFDocument } from 'pdf-lib';
import dayjs from "dayjs";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import moment from "moment-hijri";
import { getEvent, getRole, getEventDiscount, getPayment } from "../../../../api/Consumer";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" }
  }
}));

const generateInvoice = async (event, payments, discounts) => {
  const response = await fetch('/reciept.pdf');
  const templateBytes = await response.arrayBuffer();
  const pdfDoc = await PDFDocument.load(templateBytes);
  const page = pdfDoc.getPages()[0];
  const { width, height } = page.getSize();
  page.drawText(event.name, { x: 90, y: height - 210, size: 12 });
  page.drawText(`${event.number}`, { x: 120, y: height - 240, size: 12 });
  page.drawText(event.cnic, { x: 130, y: height - 270, size: 12 });
  page.drawText(event.address, { x: 120, y: height - 295, size: 12 });
  page.drawText(moment(event.date).format("DD-MM-YYYY"), { x: 495, y: height - 167, size: 12 });
  page.drawText(`${event.invoice}`, { x: 125, y: height - 165, size: 18 });
  page.drawText(event.title, { x: 30, y: height - 378, size: 14 });
  page.drawText(event.location, { x: 180, y: height - 378, size: 14 });
  page.drawText(moment(event.date).format("DD-MM-YYYY"), { x: 330, y: height - 378, size: 14 });
  page.drawText(event.start, { x: 420, y: height - 378, size: 14 });
  page.drawText(event.end, { x: 500, y: height - 378, size: 14 });
  let y = [455, 478, 500, 525];
  let totalPayments = 0;
  if (payments || payments.length > 0) {

    payments.map(
      (payment, index) => {
        page.drawText(`${moment(payment.date).format("DD-MM-YYYY")}`, { x: 30, y: height - y[index], size: 14 });
        page.drawText(`${payment.type}`, { x: 175, y: height - y[index], size: 14 });
        page.drawText(`${payment.mode}`, { x: 325, y: height - y[index], size: 14 });
        page.drawText(`${payment.amount}`, { x: 455, y: height - y[index], size: 14 });
        totalPayments += payment.amount;
      }

    )
  }
  y = [600, 625];
  let totalDiscount = 0;
  if (event.discount > 0) {
    totalDiscount = Number(totalDiscount) + Number(event.discount);
  }
  // if (discounts || discounts.length > 0) {
  //   discounts.map(
  //     (discount, index) => {
  //       page.drawText(`${discount.discountName}`, { x: 30, y: height - y[index], size: 14 });
  //       if (!discount.value) {
  //         page.drawText(`${discount.discountPrice}`, { x: 455, y: height - y[index], size: 14 });
  //         totalDiscount = Number(totalDiscount) + Number(discount.discountPrice);
  //       }
  //       else {
  //         page.drawText(`-`, { x: 475, y: height - y[index], size: 14 });
  //       }
  //     }
  //   )
  // }
  page.drawText(`${event.reason}`, { x: 85, y: height - 625, size: 14 });
  page.drawText(`${event.discount}`, { x: 85, y: height - 575, size: 14 });
  page.drawText(`${event.ref}`, { x: 375, y: height - 575, size: 14 });
  page.drawText(`${event.additionalAmount}`, { x: 85, y: height - 690, size: 14 });
  page.drawText(`${event.additionalReason}`, { x: 375, y: height - 690, size: 14 });
  page.drawText(`${Number(event.amount) + Number(totalDiscount)}`, { x: 175, y: height - 735, size: 14 });
  page.drawText(`${totalDiscount}`, { x: 175, y: height - 762, size: 14 });
  page.drawText(`${Number(event.amount) - Number(event.paid)}`, { x: 175, y: height - 790, size: 14 });
  page.drawText(`${event.amount}`, { x: 455, y: height - 735, size: 14 });
  page.drawText(`${event.payment1}`, { x: 455, y: height - 762, size: 14 });
  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const pdfUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = pdfUrl;
  a.download = `IRC Reciept ${event.invoice}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

const generateUndertaking = async (event) => {
  const response = await fetch('/undertaking.pdf');
  const templateBytes = await response.arrayBuffer();
  const pdfDoc = await PDFDocument.load(templateBytes);
  const page = pdfDoc.getPages()[1];
  const { width, height } = page.getSize();
  page.drawText(`${event.invoice}`, { x: 125, y: height - 165, size: 16 });
  page.drawText(moment(event.date).format("DD-MM-YYYY"), { x: 470, y: height - 167, size: 16 });
  page.drawText(moment(event.date).format("DD-MM-YYYY"), { x: 440, y: height - 367, size: 16 });
  page.drawText(`${new Date(event.date).toLocaleDateString("en-US", { weekday: "long" })}`, { x: 280, y: height - 367, size: 16 });
  page.drawText(event.start, { x: 120, y: height - 367, size: 16 });
  page.drawText(`${event.people}`, { x: 340, y: height - 415, size: 16 });
  page.drawText(`${event.speaker}`, { x: 300, y: height - 505, size: 16 });
  page.drawText(`${event.name}`, { x: 300, y: height - 555, size: 16 });
  page.drawText(`${event.cnic}`, { x: 300, y: height - 600, size: 16 });
  page.drawText(`${event.number}`, { x: 300, y: height - 640, size: 16 });
  page.drawText(`${event.address}`, { x: 250, y: height - 685, size: 16 });
  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const pdfUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = pdfUrl;
  a.download = `IRC Undertaking ${event.invoice}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

const EventForm = () => {

  const [event, setEvent] = useState({});
  const [discounts, setDiscounts] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    getEvent(localStorage.getItem("Event Id"))
      .then(event => {
        setEvent(
          () => {
            const updatedtEvent = event;
            getPayment(updatedtEvent.invoice)
              .then(payment =>
                setPayments(
                  () => {
                    const updatedPayment = payment;
                    return updatedPayment
                  }
                )
              );
            return updatedtEvent;
          }
        )

      });
    getEventDiscount(localStorage.getItem("Event Id")).then(setDiscounts);
  }, []);

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "View Event" }]} />
      </Box>
      <Stack spacing={1}>
        <form>
          <Grid container spacing={2}>
            <Grid size={{ md: 6, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "5px", minWidth: "100%", flexDirection: "row-reverse" }}>
              <Button variant="contained" sx={{ backgroundColor: "#222A45", marginTop: "2px", "@media (max-width: 425px)": { flex: 1 } }} onClick={() => generateUndertaking(event)}>
                <Span sx={{ textTransform: "capitalize" }}>Undertaking</Span>
              </Button>
              <Button variant="contained" sx={{ backgroundColor: "#222A45", marginTop: "2px", "@media (max-width: 425px)": { flex: 1 } }} onClick={() => generateInvoice(event, payments, discounts)}>
                <Span sx={{ textTransform: "capitalize" }}>Reciept</Span>
              </Button>
            </Grid>
            <SimpleCard title="Personal Information">
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack spacing={3}>
                    <TextField label="Registerer Name" variant="outlined" fullWidth name="name" value={event.name} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }} />
                    <TextField label="Email" variant="outlined" fullWidth name="email" type="email" value={event.email} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }} />
                  </Stack>
                </Grid>
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack spacing={3}>
                    <TextField label="CNIC" variant="outlined" fullWidth name="cnic" value={event.cnic} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }} />
                    <TextField label="Address" variant="outlined" fullWidth name="address" value={event.address} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }} />
                  </Stack>
                </Grid>
              </Grid>
            </SimpleCard>
            <SimpleCard title="Event Information">
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack spacing={3}>
                    {/* <TextField label="Event Name" variant="outlined" fullWidth name="title" value={event.title} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }} /> */}
                    <TextField label="Event Type" variant="outlined" fullWidth name="eventType" value={event.eventType} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }} />
                    <TextField
                      label="Start Time"
                      variant="outlined"
                      type="time"
                      fullWidth
                      name="start"
                      value={event.start}
                      margin="normal"
                      required
                      slotProps={{
                        input: { readOnly: true },
                        inputLabel: { shrink: true },
                      }}
                    />
                    <TextField
                      label="Date"
                      variant="outlined"
                      type="text"
                      fullWidth
                      name="date"
                      value={moment(event.date).format("DD-MM-YYYY")}
                      margin="normal"
                      required
                      slotProps={{
                        input: { readOnly: true },
                        inputLabel: { shrink: true },
                      }}
                    />
                    {
                      event.speaker != "" &&
                      <TextField label="Speaker Name" variant="outlined" fullWidth name="speaker" type="text" value={event.speaker} slotProps={{
                        input: { readOnly: true },
                        inputLabel: { shrink: true },
                      }} required />
                    }

                  </Stack>
                </Grid>
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack spacing={3}>
                    <TextField label="Venues" variant="outlined" fullWidth name="venue" value={event.location} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }} />

                    <TextField
                      label="End Time"
                      variant="outlined"
                      type="time"
                      fullWidth
                      name="end"
                      margin="normal"
                      value={event.end}
                      InputLabelProps={{ shrink: true }}
                      required
                    />
                    <TextField label="No of People" variant="outlined" fullWidth name="people" value={event.people} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }} />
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
                      value={event.discount}
                      slotProps={{
                        input: { readOnly: true },
                        inputLabel: { shrink: true },
                      }}
                    />
                    <TextField
                      label="Reference"
                      variant="outlined"
                      type="text"
                      fullWidth
                      name="ref"
                      margin="normal"
                      value={event.ref}
                      slotProps={{
                        input: { readOnly: true },
                        inputLabel: { shrink: true },
                      }}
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
                      value={event.reason}
                      slotProps={{
                        input: { readOnly: true },
                        inputLabel: { shrink: true },
                      }}
                    />
                    <TextField
                      label="Amount"
                      variant="outlined"
                      fullWidth
                      name="amount"
                      margin="normal"
                      value={Number(event.amount) == 0 ? "" : Number(event.amount)}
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
                        input: { readOnly: event.eventType != "other" && true },
                        inputLabel: { shrink: true },
                      }}
                    />
                    {/* <p>Extra Discounts</p>
                    <Box display="flex" gap={1} marginBottom={2}>
                      {
                        discounts &&
                        discounts.map((d, index) => (
                          <FormControlLabel
                            key={index}
                            control={
                              <Checkbox
                                checked={d.value}
                                name={d.discountName}
                                disabled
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
                      value={event.amount}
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
                        input: { readOnly: event.eventType != "other" && true },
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
                      value={Number(event.payment1) + Number(event.payment2) + Number(event.payment3) + Number(event.payment4)}
                      required
                      slotProps={{
                        input: { readOnly: event.eventType != "other" && true },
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
                      margin="normal"
                      value={Number(event.amount) - (Number(event.payment1) + Number(event.payment2) + Number(event.payment3) + Number(event.payment4))}
                      required
                      slotProps={{
                        input: { readOnly: event.eventType != "other" && true },
                        inputLabel: { shrink: true },
                      }}
                    />
                  </Stack>
                </Grid>
              </Grid>
            </SimpleCard>
            <SimpleCard title="Additional Charges">
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack >
                    <TextField
                      label="Additional Amount (PKR)"
                      variant="outlined"
                      fullWidth
                      name="additionalAmount"
                      type="text"
                      value={event.additionalAmount || ""}
                      // onChange={handleChange}
                      onKeyDown={(e) => {
                        if (!/^\d$/.test(e.key) && e.key !== "Backspace" && e.key !== "Delete") {
                          e.preventDefault()
                        }
                      }}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ md: 6, xs: 12 }}>
                  <Stack spacing={3}>
                    <TextField
                      label="Additional Reason"
                      variant="outlined"
                      fullWidth
                      name="additionalReason"
                      value={event.additionalReason}
                      slotProps={{
                        input: { readOnly: event.eventType != "other" && true },
                        inputLabel: { shrink: true },
                      }}
                      // onChange={handleChange}
                    />
                  </Stack>
                </Grid>
              </Grid>
            </SimpleCard>

            <SimpleCard title="Payments">
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }}>
                  <p>Payment 1</p>
                  <TextField
                    label="PaymentType1"
                    variant="outlined"
                    fullWidth
                    name="paymentType1"
                    margin="normal"
                    value={event.paymentType1}
                    slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }}
                  />
                  <FormControl sx={{ marginTop: "0.8rem" }} fullWidth>
                    <InputLabel>Payment Method</InputLabel>
                    <Select name="paymentMethod1" value={event.paymentMethod1} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }} required>
                      <MenuItem value="advance">Advance</MenuItem>
                      <MenuItem value="full">Full</MenuItem>
                      <MenuItem value="partial">Partial</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    label="Payment1"
                    variant="outlined"
                    fullWidth
                    name="payment1"
                    margin="normal"
                    value={event.payment1 == 0 ? "" : event.payment1}
                    slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }}
                  />
                </Grid>
                <Grid size={{ md: 6, xs: 12 }}>
                  <p>Payment 2</p>
                  <TextField
                    label="PaymentType2"
                    variant="outlined"
                    fullWidth
                    name="paymentType2"
                    margin="normal"
                    value={event.paymentType2}
                    slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }}
                  />
                  <FormControl sx={{ marginTop: "0.8rem" }} fullWidth>
                    <InputLabel>Payment Method</InputLabel>
                    <Select name="paymentMethod2" value={event.paymentMethod2} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }} required>
                      <MenuItem value="advance">Advance</MenuItem>
                      <MenuItem value="full">Full</MenuItem>
                      <MenuItem value="partial">Partial</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    label="Payment2"
                    variant="outlined"
                    fullWidth
                    name="payment2"
                    margin="normal"
                    value={event.payment2 == 0 ? "" : event.payment2}
                    slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }}
                  />
                </Grid>
              </Grid>
              <Grid size={{ md: 12, xs: 12 }} sx={{ mt: 1, display: "flex", gap: "20px", '@media (max-width:425px)': { flexWrap: "wrap" } }}>
                <Grid size={{ md: 6, xs: 12 }}>
                  <p>Payment 3</p>
                  <TextField
                    label="PaymentType3"
                    variant="outlined"
                    fullWidth
                    name="paymentType3"
                    margin="normal"
                    value={event.paymentType3}
                    slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }}
                  />
                  <FormControl sx={{ marginTop: "0.8rem" }} fullWidth>
                    <InputLabel>Payment Method </InputLabel>
                    <Select name="paymentMethod3" value={event.paymentMethod3} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }}>
                      <MenuItem value="advance">Advance</MenuItem>
                      <MenuItem value="full">Full</MenuItem>
                      <MenuItem value="partial">Partial</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    label="Payment3"
                    variant="outlined"
                    fullWidth
                    name="payment3"
                    margin="normal"
                    value={event.payment3 == 0 ? "" : event.payment3}
                    slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }}
                  />
                </Grid>
                <Grid size={{ md: 6, xs: 12 }}>
                  <p>Payment 4</p>
                  <TextField
                    label="PaymentType4"
                    variant="outlined"
                    fullWidth
                    name="paymentType4"
                    margin="normal"
                    value={event.paymentType4}
                    slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }}
                  />
                  <FormControl sx={{ marginTop: "0.8rem" }} fullWidth>
                    <InputLabel>Payment Method</InputLabel>
                    <Select name="paymentMethod4" value={event.paymentMethod4} slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }}>
                      <MenuItem value="advance">Advance</MenuItem>
                      <MenuItem value="full">Full</MenuItem>
                      <MenuItem value="partial">Partial</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    label="Payment4"
                    variant="outlined"
                    fullWidth
                    name="payment4"
                    margin="normal"
                    value={event.payment4 == 0 ? "" : event.payment4}
                    slotProps={{
                      input: { readOnly: true },
                      inputLabel: { shrink: true },
                    }}
                  />
                </Grid>
              </Grid>
            </SimpleCard>
          </Grid>
        </form>
      </Stack >
    </Container >
  );
};

export default EventForm;
