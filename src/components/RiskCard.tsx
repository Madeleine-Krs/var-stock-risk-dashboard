import React from "react";
import { Card, CardContent, Typography, Chip, Box} from "@mui/material";
import { Stock } from "../types/Stock";

interface RiskCardProps {
  stock: Stock;
}

const RiskCard: React.FC<RiskCardProps> = ({ stock }) => {
  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "Low":
        return "#97DACF";
      case "Medium":
        return "#FFC44E";
      case "High":
        return "#FF4E22";
      default:
        return "#9e9e9e";
    }
  };

  return (
    <Card
      sx={{
        height: 300,
        width: 300,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          flex: 1,
        }}
      >
        <Box>
          <Typography variant="h6" component="h2" gutterBottom>
            {stock.symbol}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            gutterBottom
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              minHeight: "2.5em",
              lineHeight: "1.25em",
            }}
          >
            {stock.companyName}
          </Typography>
        </Box>
        <Box sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <Typography variant="h4" color= "primary">
            {(stock.valueAtRisk * 100).toFixed(1)}%
          </Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Chip
            label={stock.riskLevel}
            size="small"
            sx={{
              backgroundColor: getRiskColor(stock.riskLevel),
              color: stock.riskLevel === "Low" ? "#000" : "#fff",
              fontWeight: "bold",
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default RiskCard;
