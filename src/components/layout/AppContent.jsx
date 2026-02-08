import { Layout, Typography } from "antd"
import { useCrypto } from "../../context/crypto-context"
import PortfolioCart from "../PortfolioChart"
import AssetsTable from "../AssetsTable"

const contentStyle = {
  textAlign: "center",
  minHeight: "calc(100vh - 60px)",
  color: "#fff",
  backgroundColor: "#001529",
  padding: "1rem",
}

export default function AppContent() {
  const { assets, crypto } = useCrypto()

  const totalPortfolio = assets
    .map((asset) => {
      const coin = crypto.find((c) => c.id === asset.id)
      return coin ? asset.amount * coin.price : 0
    })
    .reduce((acc, v) => acc + v, 0)
    .toFixed(2)

  return (
    <Layout.Content style={contentStyle}>
      <Typography.Title level={3} style={{ textAlign: "left", color: "#fff" }}>
        Portfolio: {totalPortfolio}$
      </Typography.Title>
      <PortfolioCart />
      <AssetsTable />
    </Layout.Content>
  )
}
