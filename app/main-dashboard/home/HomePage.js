"use client";

import IconButton from "@/components/IconButton";
import DropdownButton from "@/components/DropdownButton";
import { useState } from "react";
import styles from "./Home.module.css";

export default function HomePage({ collapsed }) {
  const userName = "Amalna K Harish";

  const recentActivities = [
    { usecase: "EA Usecase", status: "N/A" },
    { usecase: "EA Usecase", status: "N/A" },
    { usecase: "EA Usecase", status: "N/A" },
  ];

  function IntakeButton({ onClick }) {
    return (
      <button className={styles.intakeButton} onClick={onClick}>
        Intake
      </button>
    );
  }

  const dropdownItems = [
    { label: "Option 1", onClick: () => alert("Option 1 clicked") },
    { label: "Option 2", onClick: () => alert("Option 2 clicked") },
    { label: "Option 3", onClick: () => alert("Option 3 clicked") },
  ];

  const [selectedRows, setSelectedRows] = useState(Array(9).fill(false));

  const handleCheckboxClick = (index) => {
    const updated = [...selectedRows];
    updated[index] = !updated[index];
    setSelectedRows(updated);
  };

  const tableHeaders = [
    "",
    "Usecases",
    "Tasks",
    "Action Type",
    "Details",
    "Assigned On",
    "Due Date",
    "Actions",
  ];

  const tableData = [
    { usecase: "EAUsecase", task: "Development/production", action: "Questions Assigned", details: "0/0 Questions", assignedOn: "6/10/25", dueDate: "6/11/25" },
    { usecase: "User Feedback", task: "Testing", action: "Feedback Received", details: "Pending Review", assignedOn: "In Progress", dueDate: "6/11/25" },
    { usecase: "User Feedback", task: "Maintenance", action: "Feedback Received", details: "Pending Review", assignedOn: "Due by", dueDate: "6/11/25" },
    { usecase: "Competitor Analysis", task: "Testing", action: "Next Steps", details: "Final Submission", assignedOn: "Status", dueDate: "6/11/25" },
    { usecase: "User Feedback", task: "Development/production", action: "Feedback Received", details: "Pending Review", assignedOn: "In Progress", dueDate: "6/11/25" },
    { usecase: "EAUsecase", task: "Testing", action: "Questions Assigned", details: "0/0 Questions", assignedOn: "6/10/25", dueDate: "6/11/25" },
    { usecase: "User Feedback", task: "Maintenance", action: "Feedback Received", details: "Pending Review", assignedOn: "Due by", dueDate: "6/11/25" },
    { usecase: "Competitor Analysis", task: "Testing", action: "Next Steps", details: "Final Submission", assignedOn: "Status", dueDate: "6/11/25" },
    { usecase: "User Feedback", task: "Testing", action: "Feedback Received", details: "Pending Review", assignedOn: "In Progress", dueDate: "6/11/25" },
  ];

  return (
    <div className={`${styles.homeWrapper} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.wrapper}>
        <div className={styles.topWrapper}>
          <div className={styles.leftContent}>
            <h1 className={styles.heading}>Welcome back,</h1>
            <p className={styles.subheading}>{userName}</p>
          </div>
          <div className={styles.buttonWrapper}>
            <IconButton text="Add Usecase" icon="/icons/plus.svg" />
          </div>
        </div>

        <div className={styles.statsWrapper}>
          <div className={styles.statBox}>
            <div className={styles.contentWrapper}>
              <div className={styles.labelWrapper}>
                <span className={styles.labelText}>Controls Assigned</span>
              </div>
              <div className={styles.number}>5</div>
            </div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.contentWrapper}>
              <div className={styles.labelWrapper}>
                <span className={styles.labelText}>Questions Assigned</span>
              </div>
              <div className={styles.number}>10</div>
            </div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.contentWrapper}>
              <div className={styles.labelWrapper}>
                <span className={styles.labelText}>Reviews Assigned</span>
              </div>
              <div className={styles.number}>11</div>
            </div>
          </div>
        </div>

        <div className={styles.recentActivityWrapper}>
          <div className={styles.activityHeader}>
            <h2 className={styles.activityHeading}>Recent Activity</h2>
            <a href="#" className={styles.viewAll}>View All</a>
          </div>
          <div className={styles.activityList}>
            {recentActivities.map((activity, index) => (
              <div key={index} className={styles.activityItem}>
                <div className={styles.activityText}>
                  <span className={styles.usecaseName}>{activity.usecase}</span>
                  <span className={styles.status}>{activity.status}</span>
                </div>
                <IntakeButton onClick={() => alert("Intake clicked")} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.dataTableWrapper}>
          <div className={styles.dropdownButtonsWrapper}>
            <DropdownButton label="Action Type" items={dropdownItems} />
            <DropdownButton label="Status" items={dropdownItems} />
            <DropdownButton label="Last Assigned" items={dropdownItems} />
          </div>

          <div className={styles.tableCard}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  {tableHeaders.map((header, index) => (
                    <th key={index} className={index === 0 ? styles.checkboxHeader : styles.headerCell}>
                      <div className={index === 0 ? undefined : styles.headerTextWrapper}>
                        {index !== 0 && <span className={styles.headerText}>{header}</span>}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, index) => (
                  <tr key={index}>
                    <td className={styles.checkboxCell}>
                      <div className={styles.checkboxContent}>
                        <input
                          type="checkbox"
                          checked={selectedRows[index]}
                          onChange={() => handleCheckboxClick(index)}
                          className={styles.checkboxInput}
                        />
                      </div>
                    </td>

                    <td>{row.usecase}</td>
                    <td>{row.task}</td>
                    <td>{row.action}</td>
                    <td>{row.details}</td>
                    <td>{row.assignedOn}</td>
                    <td>{row.dueDate}</td>
                    <td className={styles.actionIcons}>
                      <img src="/icons/edit.svg" alt="Edit" onClick={() => alert(`Edit clicked for ${row.usecase}`)} />
                      <img src="/icons/trash.svg" alt="Delete" onClick={() => alert(`Delete clicked for ${row.usecase}`)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
