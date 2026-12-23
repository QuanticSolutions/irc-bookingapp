import { useEffect } from "react";
import { Box, styled } from "@mui/material";
import Breadcrumb from "app/components/Breadcrumb";
import SimpleCard from "app/components/SimpleCard";
import Grid from "@mui/material/Grid2";
import LineChart from "./LineChart";
import DoughnutChart from "./Doughnut";
import ComparisonChart from "./ComparisonChart";
import { getRole, isAuthenticated } from "../../../../api/Consumer";
import { Navigate } from "react-router-dom";


const Container = styled("div")(({ theme }) => ({
	margin: 30,
	[theme.breakpoints.down("sm")]: { margin: 16 },
	"& .breadcrumb": { marginBottom: 30, [theme.breakpoints.down("sm")]: { marginBottom: 16 } }
}));

export default function AppEchart() {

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
		<Container>
			<Box className="breadcrumb">
				<Breadcrumb routeSegments={[{ name: "Reports", path: "/reports" }]} />
			</Box>
			<Grid container spacing={6}>
				<Grid size={{ md: 6, xs: 12 }} sx={{ mt: 2 }}>
					<Box >
						<SimpleCard title="Cancelations">
							<DoughnutChart
								height="350px"
							/>
						</SimpleCard>
					</Box>
					<Box sx={{ py: "12px" }} />
					<Box sx={{ mt: "0.5rem" }}>
						<SimpleCard title="Bookings">
							<LineChart
								height="350px"
							/>
						</SimpleCard>
					</Box>
				</Grid>
				<Grid size={{ md: 6, xs: 12 }} sx={{ mt: 2 }}>
					<Box>
						<SimpleCard title="Transactions">
							<ComparisonChart
								height="350px"
							/>
						</SimpleCard>
					</Box>
				</Grid>
			</Grid>
		</Container>
	);
}
