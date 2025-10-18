import React from "react";
import styles from "../../app.module.css";
import DashboardMain from "../../components/Dashboard/DashboardMain";

const Dashboard = () => {
  return (
    <>
      <section className={styles.containertable}>
        <div className={styles.upperhead}>
          <h4>Dashboard</h4>
        </div>
        <DashboardMain/>
      </section>
    </>
  );
};

export default Dashboard;
