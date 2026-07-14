import { useEffect } from "react";
import { Fragment } from "react";
import Grid from "@mui/material/Grid2";
import { styled } from "@mui/material/styles";
import DonorsTable from "./shared/DonorsTable";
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
        <Breadcrumb routeSegments={[{ name: "Donation For" }]} />
        <Grid container>
          <Grid size={{ md: 12, xs: 12 }}>
            <DonorsTable />
          </Grid>
        </Grid>
      </ContentBox>
    </Fragment>
  );
}
