import { useEffect } from "react";
import { Fragment } from "react";
import Grid from "@mui/material/Grid2";
import { styled } from "@mui/material/styles";
import PaymentsTable from "./shared/PaymentsTable";
import Breadcrumb from "app/components/Breadcrumb";
import { getRole, isAuthenticated } from "../../../api/Consumer";
import { Navigate } from "react-router-dom";


const ContentBox = styled("div")(({ theme }) => ({
  margin: "2rem",
  [theme.breakpoints.down("sm")]: { margin: "1rem" }
}));


export default function Analytics() {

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

  return (
    <Fragment>
      <ContentBox className="analytics">
        <Breadcrumb routeSegments={[{ name: "Payments" }]} />
        <Grid container>
          <Grid size={{ md: 12, xs: 12 }}>
            <PaymentsTable />
          </Grid>
        </Grid>
      </ContentBox>
    </Fragment>
  );
}
