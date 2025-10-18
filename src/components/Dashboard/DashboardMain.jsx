import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import styles from "./dashboard.module.css";
import AnalyticsService from "../../services/AnalyticsService";

const DashboardMain = () => {
  const [calendarType, setCalendarType] = useState("daily");
  const [totalCalendarType, setTotalCalendarType] = useState("total");
  const [totalCounts, setTotalCounts] = useState(null);
  const [userCounts, setUserCounts] = useState([]);
  const [organizationCounts, setOrganizationCounts] = useState([]);
  const [agentCounts, setAgentCounts] = useState([]);
  const [tokenCounts, setTokenCounts] = useState([]);
  const [activeUsers, setActiveUsers] = useState(null);
  const [totalTokenOrganizations, setTotalTokenOrganizations] = useState(null);
  const [totalTokenAgents, setTotalTokenAgents] = useState(null);
  const [totalTokenCounts,setTotalTokenCounts] = useState(null);

  const lineChartUsers = {
    chart: {
      type: "bar",
      stacked: true, // Enables stacked bars
      toolbar: { show: false },
    },
    colors: ["#1890FF", "#91D5FF"], // Light blue and darker blue
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50%", // Adjust bar width
        endingShape: "rounded", // Rounded bars
        borderRadius: 8
      },
    },
    dataLabels: {
      enabled: false, // Hides values on bars
    },
    xaxis: {
      categories: userCounts?.length > 0 && userCounts.map((item) => calendarType === "monthly" && new Date(item.month).toLocaleString('default', { month: 'short' }) || calendarType === "daily" && new Date(item.day).toLocaleString('default', { month: 'short' }) || calendarType === "weekly" && new Date(item.week).toLocaleDateString('default', { month: 'short' })),
      labels: {
        style: {
          colors: "#888", // Gray axis labels
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#888", // Gray axis labels
        },
      },
    },
    tooltip: {
      y: {
        formatter: (val) => `${val}`, // Adds a dollar sign to values
      },
    },
    grid: {
      borderColor: "#e0e0e0", // Light gray grid lines
    },
    legend: {
      show: false, // Hides legend
    },
  };

  const lineChartUsersSerires = [
    {
      name: 'Used Tokens',
      data: userCounts?.length > 0 && userCounts.map((item) => item.total_used_tokens)
      // data: data.map(item => item.value)
    },
    {
      name: 'Embedding Tokens',
      data: userCounts?.length > 0 && userCounts.map((item) => item.total_used_embedding_tokens)
      // data: data.map(item => item.value)
    },
  ];

  const lineChartOrganizations = {
    chart: {
      type: "bar",
      stacked: true, // Enables stacked bars
      toolbar: { show: false },
    },
    colors: ["#1890FF", "#91D5FF"], // Light blue and darker blue
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50%", // Adjust bar width
        endingShape: "rounded", // Rounded bars
        borderRadius: 8
      },
    },
    dataLabels: {
      enabled: false, // Hides values on bars
    },
    xaxis: {
      categories: organizationCounts?.length > 0 && organizationCounts.map((item) => calendarType === "monthly" && new Date(item.month).toLocaleString('default', { month: 'short' }) || calendarType === "daily" && new Date(item.day).toLocaleString('default', { month: 'short' }) || calendarType === "weekly" && new Date(item.week).toLocaleDateString('default', { month: 'short' })),
      labels: {
        style: {
          colors: "#888", // Gray axis labels
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#888", // Gray axis labels
        },
      },
    },
    tooltip: {
      y: {
        formatter: (val) => `${val}`, // Adds a dollar sign to values
      },
    },
    grid: {
      borderColor: "#e0e0e0", // Light gray grid lines
    },
    legend: {
      show: false, // Hides legend
    },
  };

  const lineChartOrganizationsSerires = [
    {
      name: 'Used Token',
      data: organizationCounts?.length > 0 && organizationCounts.map((item) => item.total_used_tokens)
      // data: data.map(item => item.value)
    },
    {
      name: 'Embedding Token',
      data: organizationCounts?.length > 0 && organizationCounts.map((item) => item.total_used_embedding_tokens)
      // data: data.map(item => item.value)
    },
  ];

  const lineChartTokens = {
    chart: {
      type: "bar",
      stacked: true, // Enables stacked bars
      toolbar: { show: false },
    },
    colors: ["#1890FF", "#91D5FF"], // Light blue and darker blue
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50%", // Adjust bar width
        endingShape: "rounded", // Rounded bars
        borderRadius: 8
      },
    },
    dataLabels: {
      enabled: false, // Hides values on bars
    },
    xaxis: {
      categories: tokenCounts?.length > 0 && tokenCounts.map((item) => calendarType === "monthly" && new Date(item.month).toLocaleString('default', { month: 'short' }) || calendarType === "daily" && new Date(item.day).toLocaleString('default', { month: 'short' }) || calendarType === "weekly" && new Date(item.week).toLocaleDateString('default', { month: 'short' })),
      labels: {
        style: {
          colors: "#888", // Gray axis labels
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#888", // Gray axis labels
        },
      },
    },
    tooltip: {
      y: {
        formatter: (val) => `${val}`, // Adds a dollar sign to values
      },
    },
    grid: {
      borderColor: "#e0e0e0", // Light gray grid lines
    },
    legend: {
      show: false, // Hides legend
    },
  };

  const lineChartTokensSerires = [
    {
      name: 'Used Token',
      data: tokenCounts?.length > 0 && tokenCounts.map((item) => item.total_used_tokens)
      // data: data.map(item => item.value)
    },
    {
      name: 'Embedding Token',
      data: tokenCounts?.length > 0 && tokenCounts.map((item) => item.total_used_embedding_tokens)
      // data: data.map(item => item.value)
    },
  ];

  const agentChart = {
    chart: {
      type: "bar",
      toolbar: { show: false },
    },
    colors: ["#1890FF", "#91D5FF"], // Light blue and darker blue
    plotOptions: {
      bar: {
        horizontal: true, // Makes the bars horizontal
        barHeight: "90%", // Adjusts the height of the bars
        endingShape: "rounded", // Rounded bar ends
        borderRadius: 8
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: "14px",
        colors: ["#FFF"], // Dark text for values
      },
    },
    xaxis: {
      categories: agentCounts?.length > 0 && agentCounts?.map((item) => item.agent_name),
      labels: {
        style: {
          colors: "#888", // Axis label color
          fontSize: "14px",
        },
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#888", // Labels on the left side
          fontSize: "14px",
        },
      },
    },
    grid: {
      borderColor: "#e0e0e0", // Light grid lines
    },
    tooltip: {
      y: {
        formatter: (val) => val, // Value without extra formatting
      },
    },
  };

  const agentSeries = [
    {
      data: agentCounts?.length > 0 && agentCounts?.map((item) => item.total_used_tokens)
    }
  ];

  useEffect(() => {
    AnalyticsService.getAllTotals().then((response) => {
      if (response.data.status === 200) {
        setTotalCounts(response.data.data);
      }
    })
  }, [calendarType])

  useEffect(() => {
    AnalyticsService.getAllUserCounts({ calendar_type: calendarType }).then((response) => {
      if (response.data.status === 200) {
        setUserCounts(response.data.data);
      }
    })
  }, [calendarType])

  useEffect(() => {
    AnalyticsService.getAllOrganizationCounts({ calendar_type: calendarType }).then((response) => {
      if (response.data.status === 200) {
        setOrganizationCounts(response.data.data);
      }
    })
  }, [calendarType])

  useEffect(() => {
    AnalyticsService.getAllAgentCounts().then((response) => {
      if (response.data.status === 200) {
        setAgentCounts(response.data.data);
      }
    })
  }, [calendarType])

  useEffect(() => {
    AnalyticsService.getAllTokenCounts({ calendar_type: calendarType }).then((response) => {
      if (response.data.status === 200) {
        setTokenCounts(response.data.data);
      }
    })
  }, [calendarType])

  useEffect(() => {
    AnalyticsService.gatAllActiveUsers({ calendar_type: totalCalendarType }).then((response) => {
      if (response.data.status === 200) {
        setActiveUsers(response.data.data);
      }
    })
  }, [calendarType])

  useEffect(() => {
    AnalyticsService.totalTokenOrganizations({ calendar_type: totalCalendarType }).then((response) => {
      if (response.data.status === 200) {
        setTotalTokenOrganizations(response.data.data);
      }
    })
  }, [calendarType])

  useEffect(() => {
    AnalyticsService.totalTokenAgents({ calendar_type: totalCalendarType }).then((response) => {
      if (response.data.status === 200) {
        setTotalTokenAgents(response.data.data);
      }
    })
  }, [calendarType])

  useEffect(() => {
    AnalyticsService.totalTokenCosts({ calendar_type: totalCalendarType }).then((response) => {
      if (response.data.status === 200) {
        setTotalTokenCounts(response.data.data);
      }
    })
  }, [calendarType])



  return (
    <>
      <div className={styles.dashboardMain}>
        <div className={styles.header}>
          <div className={styles.tabButton}>
            <button>Overview</button>
          </div>
          <div className={styles.timeRange}>
            <div>
              <button
                className={calendarType === "daily" ? styles.active : ""}
                onClick={() => { setCalendarType("daily"); setTotalCalendarType("total") }}
              >
                All
              </button>
              <button
                className={calendarType === "daily" ? styles.active : ""}
                onClick={() => { setCalendarType("daily"); setTotalCalendarType("daily") }}
              >
                Daily
              </button>
              <button
                className={calendarType === "weekly" ? styles.active : ""}
                onClick={() => { setCalendarType("weekly"); setTotalCalendarType("weekly") }}
              >
                Weekly
              </button>
              <button
                className={calendarType === "monthly" ? styles.active : ""}
                onClick={() => { setCalendarType("monthly"); setTotalCalendarType("monthly") }}
              >
                Monthly
              </button>
              {/* <button
                className={timeRange === "all year" ? styles.active : ""}
                onClick={() => setTimeRange("all year")}
              >
                All year
              </button> */}
            </div>
            {/* <div className={styles.dateRangeContainer}>
              <input
                type="datetime-local"
                placeholder="Start date"
                className={styles.dateInput}
                value="2017-06-01T08:30"
              />
              <span className={styles.dateRangeSeparator}>→</span>
              <input
                type="datetime-local"
                placeholder="End date"
                className={styles.dateInput}
                value="2017-06-01T08:30"
              />
            </div> */}
          </div>
        </div>
      </div>
      <div className={styles.moduleCard}>
        <div className={styles.card}>
          <h3>Users</h3>
          <h2>{totalCounts?.total_users}</h2>
        </div>
        <div className={styles.card}>
          <h3>Organizations</h3>
          <h2>{totalCounts?.total_organizations}</h2>
        </div>
        <div className={styles.card}>
          <h3>Agents</h3>
          <h2>{totalCounts?.tota_agents}</h2>
        </div>
        <div className={styles.card}>
          <h3>Tokens</h3>
          <h2>{totalCounts?.total_tokens}</h2>
        </div>
        <div className={styles.card}>
          <h3>Cost</h3>
          <h2>----</h2>
        </div>
      </div>
      <div className={styles.chartContainer}>
        <div className={styles.content}>
          <div className={styles.chartHeading}>
            <h2>Users</h2>
          </div>
          <div className={styles.piDonut}>
            <div className={styles.piDonutContent}>
              <div className={styles.piDonutData}>
                <span>Active Users</span>
                <h2>{activeUsers}</h2>
              </div>
              <div className={styles.piDonutData}>
                <span>Total Cost</span>
                <h2>-----</h2>
              </div>
              <div className={styles.piDonutCount}>
                <div>
                  <span></span>
                  <span>Token Used</span>
                </div>
                <div>
                  <span></span>
                  <span>Total Cost</span>
                </div>
              </div>
            </div>
            <div className={styles.piDonutContent}>
              <h2>Token Usage and Cost</h2>
              <ReactApexChart options={lineChartUsers} series={lineChartUsersSerires} type="bar" height={320} />
              <h6>Showing total number of tokens</h6>
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.tokenHead}><h2>Organizations</h2><select><option>Organizations</option></select></div>
          <div className={styles.piDonut}>
            <div className={styles.piDonutContent}>
              <div className={styles.piDonutData}>
                <span>Total Tokens</span>
                <h2>{totalTokenOrganizations}</h2>
              </div>
              <div className={styles.piDonutData}>
                <span>Total Cost</span>
                <h2>----</h2>
              </div>
              <div className={styles.piDonutCount}>
                <div>
                  <span></span>
                  <span>Token Used</span>
                </div>
                <div>
                  <span></span>
                  <span>Total Cost</span>
                </div>
              </div>
            </div>
            <div className={styles.piDonutContent}>
              <h2>Token Usage and Cost</h2>
              <ReactApexChart options={lineChartOrganizations} series={lineChartOrganizationsSerires} type="bar" height={320} />
              <h6>Showing total number of tokens</h6>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.chartContainer}>
        <div className={styles.content}>
          <div className={styles.chartHeading}>
            <h2>Agents</h2>
          </div>
          <div className={styles.piDonut}>
            <div className={styles.piDonutContent}>
              <div className={styles.piDonutData}>
                <span>Agents</span>
                <h2>{totalTokenAgents}</h2>
              </div>
              <div className={styles.piDonutData}>
                <span>Total cost</span>
                <h2>----</h2>
              </div>
              <div className={styles.piDonutCount}>
                <div>
                  <span></span>
                  <span>Token Used</span>
                </div>
                <div>
                  <span></span>
                  <span>Total Cost</span>
                </div>
              </div>
            </div>
            <div className={styles.piDonutContent}>
              <h2>Token Usage and Cost</h2>
              <ReactApexChart options={agentChart} series={agentSeries} type="bar" height={320} />
              <h6>Showing total number of tokens</h6>
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.chartHeading}>
            <h2>Token Usage and Cost</h2>
          </div>
          <div className={styles.piDonut}>
            <div className={styles.piDonutContent}>
              <div className={styles.piDonutData}>
                <span>Total Tokens</span>
                <h2>{totalTokenCounts}</h2>
              </div>
              <div className={styles.piDonutData}>
                <span>Total Cost</span>
                <h2>----</h2>
              </div>
              <div className={styles.piDonutCount}>
                <div>
                  <span></span>
                  <span>Token Used</span>
                </div>
                <div>
                  <span></span>
                  <span>Total Cost</span>
                </div>
              </div>
            </div>
            <div className={styles.piDonutContent}>
              <h2>Token Usage and Cost</h2>
              <ReactApexChart options={lineChartTokens} series={lineChartTokensSerires} type="bar" height={320} />
              <h6>Showing total number of tokens</h6>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardMain;
