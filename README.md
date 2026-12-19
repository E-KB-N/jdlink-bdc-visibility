# BDC Commercial & Operational Visibility Prototype

An interactive analytics prototype designed to demonstrate commercial visibility, depot stock reconciliation, and credit risk monitoring in a downstream petroleum Bulk Distribution Company (BDC) environment.

Built with **React, Vite, Tailwind CSS, and Recharts** using realistic synthetic data modeled around Ghanaian petroleum distribution depots (Tema, Takoradi, Kumasi, and Tamale).

## Live Demo
Add your deployed Vercel URL here after deployment (for example: `https://jdlink-bdc-visibility.vercel.app`).

## Overview
Downstream petroleum operations depend on accurate tracking of bulk product movement, physical versus book inventory variance, and Oil Marketing Company (OMC) credit exposure. This prototype brings those core reporting streams into a single light mode executive interface with dynamic filtering.

**Note on Data:** All figures, depot stocks, product volumes, and OMC accounts in this project are entirely synthetic and created solely to illustrate analytical structure and reporting logic.

## Key Features
* **Executive Overview:** Real time KPI cards tracking total product liftings, estimated gross margin, physical versus book stock variance, and OMC credit exposure across 30, 60, and 90 day rolling windows.
* **Depot Stock Reconciliation:** Compares book closing stock against physical dip readings across AGO (Diesel), PMS (Petrol), and LPG, automatically flagging variances exceeding ±0.50% for audit review alongside stock cover days.
* **OMC Credit & Aging:** Monitors credit limits, outstanding balances, utilization percentages, and days past due across partner OMCs with Healthy, Watch, and Overdue risk classifications.
* **Data Governance Framework:** Outlines the automated daily extraction, exception tolerance rules, and single source of truth architecture designed to connect Power Automate Desktop, Power Query, SQL, Excel Power Pivot, and Power BI.
* **Interactive Filtering:** Slice all KPIs, charts, and tables simultaneously by rolling time window, depot, and product.

## Tech Stack
* **Frontend:** React 18, Vite
* **Styling:** Tailwind CSS v4
* **Data Visualization:** Recharts
* **Icons:** Lucide React
* **Deployment:** GitHub & Vercel

## Running Locally
1. Clone the repository:
   ```bash
   git clone [https://github.com/E-KB-N/jdlink-bdc-visibility.git](https://github.com/E-KB-N/jdlink-bdc-visibility.git)
   cd jdlink-bdc-visibility
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```

## Planned Companion Versions
* **Excel Workbook (`.xlsx`):** Star schema model built with Power Query and Power Pivot DAX measures mirroring the KPIs in this web app.
* **Power BI Report (`.pbix`):** Interactive executive dashboard designed on the same synthetic dataset.

## Author
**Edward Kojo Boateng Ntow**
Commercial Systems & Performance Analyst | Accra, Ghana
* **Portfolio:** [ekbn-analytics-portfolio-iota.vercel.app](https://ekbn-analytics-portfolio-iota.vercel.app/)
* **GitHub:** [github.com/E-KB-N](https://github.com/E-KB-N)
