import { useEffect } from "react";
import { Fragment } from "react";
import Grid from "@mui/material/Grid2";
import { styled } from "@mui/material/styles";
import StatCards2 from "./shared/StatCards2";
import EventsTable from "./shared/EventsTable";
import Breadcrumb from "app/components/Breadcrumb";
import { isAuthenticated } from "../../../api/Consumer";


const ContentBox = styled("div")(({ theme }) => ({
  margin: "2rem",
  [theme.breakpoints.down("sm")]: { margin: "1rem" }
}));

export default function Analytics() {

  useEffect(
    () => {
      if (!isAuthenticated()) {
        window.location.href = "/session/signin";
      }
    },
    []
  )

  return (
    <Fragment>
      <ContentBox className="analytics">
        <Breadcrumb routeSegments={[{ name: "Dashboard" }]} />
        <Grid container>
          <Grid size={{ md: 12, xs: 12 }}>
            <StatCards2 />
            <EventsTable title="Events Today" />
          </Grid>
        </Grid>
      </ContentBox>
    </Fragment>
  );
}
