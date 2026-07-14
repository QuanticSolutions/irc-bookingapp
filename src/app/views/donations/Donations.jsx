import { useEffect } from "react";
import { Fragment } from "react";
import Grid from "@mui/material/Grid2";
import { styled } from "@mui/material/styles";
import EventsTable from "./shared/DonationsTable";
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
        <Breadcrumb routeSegments={[{ name: "Events" }]} />
        <Grid container>
          <Grid size={{ md: 12, xs: 12 }}>
            <EventsTable />
          </Grid>
        </Grid>
      </ContentBox>
    </Fragment>
  );
}
