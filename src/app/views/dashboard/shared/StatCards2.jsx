import Fab from "@mui/material/Fab";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid2";
import { lighten, styled, useTheme } from "@mui/material/styles";
import ExpandLess from "@mui/icons-material/ExpandLess";
import StarOutline from "@mui/icons-material/StarOutline";
import TrendingUp from "@mui/icons-material/TrendingUp";
import { useEffect, useState } from "react";
import { getEvents } from "../../../../api/Consumer";
import moment from "moment-hijri";

const ContentBox = styled("div")(() => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center"
}));

const FabIcon = styled(Fab)(() => ({
  width: "44px !important",
  height: "44px !important",
  boxShadow: "none !important"
}));

const H3 = styled("h3")(() => ({
  margin: 0,
  fontWeight: "500",
  marginLeft: "12px"
}));

const H1 = styled("h1")(({ theme }) => ({
  margin: 0,
  flexGrow: 1,
  color: theme.palette.text.secondary
}));

const Span = styled("span")(() => ({
  fontSize: "13px",
  marginLeft: "4px"
}));

const IconBox = styled("div")(() => ({
  width: 16,
  height: 16,
  color: "#fff",
  display: "flex",
  overflow: "hidden",
  borderRadius: "300px ",
  justifyContent: "center",
  "& .icon": { fontSize: "14px" }
}));

const formatPKR = (value) =>
  new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0
  }).format(value);


export default function StatCards2() {
  const { palette } = useTheme();
  const bgError = lighten(palette.error.main, 0.85);

  const [stats, setStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    pendingPayments: 0,
    totalPaidAmount: 0,
    upcomingEvents: 0
  });

  useEffect(() => {
    getEvents().then((res) => {
      const events = res || [];

      const totalBookings = events.length;

      const totalRevenue = events
        .filter((e) => e.paid)
        .reduce((sum, e) => sum + parseInt(e.amount || 0), 0);

      const totalPaidAmount = events.reduce(
        (sum, e) => sum + parseInt(e.paid || 0),
        0
      );

      const pendingPayments = events
        .filter(
          (e) => parseInt(e.amount || 0) - parseInt(e.paid || 0) > 0
        )
        .reduce(
          (sum, e) =>
            sum +
            (parseInt(e.amount || 0) - parseInt(e.paid || 0)),
          0
        );

      const upcomingEvents = events.filter(
        (e) =>
          moment(e.date).isAfter(moment(), "day")
      ).length;

      setStats({
        totalBookings,
        totalRevenue,
        totalPaidAmount,
        pendingPayments,
        upcomingEvents,
      });
    });

  }, []);

  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid size={{ md: 6, xs: 12 }}>
        <Card elevation={3} sx={{ p: 2 }}>
          <ContentBox>
            <FabIcon size="medium" sx={{ background: "rgba(9, 182, 109, 0.15)" }}>
              <TrendingUp color="success" />
            </FabIcon>
            <H3 color="#08ad6c">Total Bookings</H3>
          </ContentBox>

          <ContentBox sx={{ pt: 2 }}>
            <H1>{stats.totalBookings}</H1>
            <IconBox sx={{ backgroundColor: "success.main" }}>
              <ExpandLess className="icon" />
            </IconBox>
            {/* <Span color="#08ad6c">(+0%)</Span> */}
          </ContentBox>
        </Card>
      </Grid>

      {/* <Grid size={{ md: 6, xs: 12 }}>
        <Card elevation={3} sx={{ p: 2 }}>
          <ContentBox>
            <FabIcon size="medium" sx={{ backgroundColor: bgError, overflow: "hidden" }}>
              <StarOutline color="error" />
            </FabIcon>

            <H3 color="error.main">Upcoming Events</H3>
          </ContentBox>

          <ContentBox sx={{ pt: 2 }}>
            <H1>{stats.upcomingEvents}</H1>
            <IconBox sx={{ backgroundColor: "error.main" }}>
              <ExpandLess className="icon" />
            </IconBox>
             </ContentBox>
        </Card>
      </Grid> */}

      <Grid size={{ md: 6, xs: 12 }}>
        <Card elevation={3} sx={{ p: 2 }}>
          <ContentBox>
            <FabIcon size="medium" sx={{ backgroundColor: bgError, overflow: "hidden" }}>
              <StarOutline color="error" />
            </FabIcon>

            <H3 color="error.main">Total Revenue</H3>
          </ContentBox>

          <ContentBox sx={{ pt: 2 }}>
            <H1>{formatPKR(stats.pendingPayments + stats.totalPaidAmount)}</H1>
            <IconBox sx={{ backgroundColor: "error.main" }}>
              <ExpandLess className="icon" />
            </IconBox>
            {/* <Span color="error.main">(+0%)</Span> */}
          </ContentBox>
        </Card>
      </Grid>

      <Grid size={{ md: 6, xs: 12 }}>
        <Card elevation={3} sx={{ p: 2 }}>
          <ContentBox>
            <FabIcon size="medium" sx={{ backgroundColor: bgError, overflow: "hidden" }}>
              <StarOutline color="error" />
            </FabIcon>

            <H3 color="error.main">Total Amount Paid</H3>
          </ContentBox>

          <ContentBox sx={{ pt: 2 }}>
            <H1>{formatPKR(stats.totalPaidAmount)}</H1>
            <IconBox sx={{ backgroundColor: "error.main" }}>
              <ExpandLess className="icon" />
            </IconBox>
            {/* <Span color="error.main">(+0%)</Span> */}
          </ContentBox>
        </Card>
      </Grid>

      <Grid size={{ md: 6, xs: 12 }}>
        <Card elevation={3} sx={{ p: 2 }}>
          <ContentBox>
            <FabIcon size="medium" sx={{ backgroundColor: bgError, overflow: "hidden" }}>
              <StarOutline color="error" />
            </FabIcon>

            <H3 color="error.main">Pending Payments</H3>
          </ContentBox>

          <ContentBox sx={{ pt: 2 }}>
            <H1>{formatPKR(stats.pendingPayments)}</H1>
            <IconBox sx={{ backgroundColor: "error.main" }}>
              <ExpandLess className="icon" />
            </IconBox>
            {/* <Span color="error.main">(+0%)</Span> */}
          </ContentBox>
        </Card>
      </Grid>

    </Grid>
  );
}
