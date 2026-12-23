import { useEffect } from "react";
import { Fragment } from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid2";
import { styled, useTheme } from "@mui/material/styles";
import VenuesTable from "./shared/VenuesTable";
import Breadcrumb from "app/components/Breadcrumb";
import { getRole, isAuthenticated } from "../../../api/Consumer";
import { Navigate } from "react-router-dom";

const ContentBox = styled("div")(({ theme }) => ({
  margin: "2rem",
  [theme.breakpoints.down("sm")]: { margin: "1rem" }
}));

const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  marginRight: ".5rem",
  textTransform: "capitalize"
}));

const SubTitle = styled("span")(({ theme }) => ({
  fontSize: "0.875rem",
  color: theme.palette.text.secondary
}));

const H4 = styled("h4")(({ theme }) => ({
  fontSize: "1rem",
  fontWeight: "500",
  marginBottom: "1rem",
  textTransform: "capitalize",
  color: theme.palette.text.secondary
}));

export default function Venues() {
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
      <Breadcrumb routeSegments={[{ name: "Venues" }] } />
        <Grid container>
          <Grid size={{ md: 12, xs: 12 }}>
            <VenuesTable title="Venues" />
          </Grid>
        </Grid>
      </ContentBox>
    </Fragment>
  );
}
