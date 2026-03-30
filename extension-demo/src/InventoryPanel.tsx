import { useEffect, useLayoutEffect, useState } from "react";
import { PanelExtensionContext } from "@foxglove/extension";
import {
  FaChartBar,
  FaCheckCircle,
  FaCogs,
  FaCalendarAlt,
  FaSearch,
  FaDownload,
} from "react-icons/fa";

interface Props {
  context: PanelExtensionContext;
  rosUrl: string;
}

export function InventoryPanel({ context, rosUrl }: Props) {
  const [renderDone, setRenderDone] = useState<(() => void) | undefined>();
  const [aggregateBy, setAggregateBy] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [actionFilter, setActionFilter] = useState("All");
  const [filterDate, setFilterDate] = useState("");

  const [searchTerm, setSearchTerm] = useState("");

  useLayoutEffect(() => {
    context.onRender = (_renderState, done) => setRenderDone(() => done);
  }, [context]);

  useEffect(() => {
    renderDone?.();
  }, [renderDone]);

  console.log("ROS Server URL:", rosUrl);

  // Dummy inventory data
  const inventoryData = [
    {
      product: "Drone Battery",
      mission: "A1001",
      code: "DB-452",
      location: "Rack 3 - B12",
      status: "Available",
      inventoryAction: "Inspection Pending",
      completedOn: "2025-11-02T10:45",
      action: "...",
    },
    {
      product: "Camera Lens",
      mission: "A1002",
      code: "CL-209",
      location: "Rack 1 - A07",
      status: "In Use",
      inventoryAction: "Assigned to Mission",
      completedOn: "2025-11-01T15:30",
      action: "...",
    },
    {
      product: "Propeller",
      mission: "A1003",
      code: "PR-305",
      location: "Rack 2 - C11",
      status: "Damaged",
      inventoryAction: "Needs Replacement",
      completedOn: "2025-10-31T11:10",
      action: "...",
    },
    {
      product: "Controller",
      mission: "A1004",
      code: "CT-121",
      location: "Shelf 4 - D09",
      status: "Available",
      inventoryAction: "Ready for Dispatch",
      completedOn: "2025-11-02T09:20",
      action: "...",
    },
    {
      product: "Landing Gear",
      mission: "A1005",
      code: "LG-998",
      location: "Rack 5 - E15",
      status: "In Repair",
      inventoryAction: "Under Maintenance",
      completedOn: "2025-10-29T17:50",
      action: "...",
    },
  ];

  // Filter logic
  const filteredData = inventoryData.filter((item) => {
    const matchesStatus = statusFilter === "All" || item.status === statusFilter;
    const matchesAction = actionFilter === "All" || item.inventoryAction.includes(actionFilter);

    const matchesAggregate = aggregateBy === "All" || item.product.includes(aggregateBy);

    const matchesDate = !filterDate
      ? true
      : new Date(item.completedOn).toDateString() === new Date(filterDate).toDateString();

    const search = searchTerm.toLowerCase();
    const matchesSearch =
      item.product.toLowerCase().includes(search) ||
      item.mission.toLowerCase().includes(search) ||
      item.code.toLowerCase().includes(search) ||
      item.location.toLowerCase().includes(search) ||
      item.status.toLowerCase().includes(search) ||
      item.inventoryAction.toLowerCase().includes(search);

    return matchesStatus && matchesAction && matchesDate && matchesSearch && matchesAggregate;
  });

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
        backgroundColor: "#fafafa",
        fontFamily: "Inter, sans-serif",
        color: "#111",
        padding: "1rem",
        boxSizing: "border-box",
      }}
    >
      {/* Header with Filters */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
          flexWrap: "wrap",
        }}
      >
        <h3 style={{ margin: 0, fontSize: "20px", fontWeight: "bolder" }}>Inventory</h3>

        <div
          style={{
            display: "flex",
            gap: "0.7rem",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Search */}
          <div style={{ position: "relative" }}>
            <FaSearch
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#555",
                fontSize: "14px",
              }}
            />
            <input
              type="text"
              placeholder="Search all columns..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: "0.4rem 0.8rem 0.4rem 2rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
                minWidth: "200px",
              }}
            />
          </div>

          {/* Aggregated By */}
          <div style={{ position: "relative" }}>
            <FaChartBar
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#555",
                fontSize: "14px",
              }}
            />
            <select
              value={aggregateBy}
              onChange={(e) => setAggregateBy(e.target.value)}
              style={{
                padding: "0.4rem 0.8rem 0.4rem 2rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
                backgroundColor: "#fff",
                cursor: "pointer",
                minWidth: "180px",
              }}
            >
              <option value="All">Aggregated By: All</option>
              <option value="Drone Battery">Drone Battery </option>
              <option value="Camera Lens">Camera Lens</option>
              <option value="Propeller">Propeller</option>
              <option value="Controller">Controller</option>
              <option value="Landing Gear">Landing Gear</option>
            </select>
          </div>

          {/* Inventory Action Filter */}
          <div style={{ position: "relative" }}>
            <FaCogs
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#007bff",
                fontSize: "14px",
              }}
            />
            <select
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              style={{
                padding: "0.4rem 0.8rem 0.4rem 2rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
                backgroundColor: "#fff",
                cursor: "pointer",
                minWidth: "160px",
              }}
            >
              <option value="All">Inventory Action</option>
              <option value="Inspection Pending">Inspection Pending</option>
              <option value="Assigned to Mission">Assigned to Mission</option>
              <option value="Needs Replacement">Needs Replacement</option>
              <option value="Ready for Dispatch">Ready for Dispatch</option>
              <option value="Under Maintenance">Under Maintenance</option>
            </select>
          </div>

          {/* Status Filter */}
          <div style={{ position: "relative" }}>
            <FaCheckCircle
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#28a745",
                fontSize: "14px",
              }}
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                padding: "0.4rem 0.8rem 0.4rem 2rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
                backgroundColor: "#fff",
                cursor: "pointer",
                minWidth: "160px",
              }}
            >
              <option value="All">Status: All</option>
              <option value="Available">Available</option>
              <option value="In Use">In Use</option>
              <option value="In Repair">In Repair</option>
              <option value="Damaged">Damaged</option>
            </select>
          </div>

          {/* Date Filter */}
          <div style={{ position: "relative" }}>
            <FaCalendarAlt
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#555",
                fontSize: "14px",
              }}
            />
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              style={{
                padding: "0.4rem 0.8rem 0.4rem 2rem",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div
        style={{
          position: "relative", // important for positioning the button inside
          flex: 1,
          backgroundColor: "#fff",
          borderRadius: "10px",
          overflow: "auto",
          boxShadow: "0 0 5px rgba(0,0,0,0.1)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.9rem",
          }}
        >
          <thead style={{ backgroundColor: "#f3f3f3", textAlign: "left" }}>
            <tr>
              <th style={{ padding: "10px" }}>Product</th>
              <th style={{ padding: "10px" }}>Mission</th>
              <th style={{ padding: "10px" }}>Code</th>
              <th style={{ padding: "10px" }}>Location</th>
              <th style={{ padding: "10px" }}>Status</th>
              <th style={{ padding: "10px" }}>Inventory Action</th>
              <th style={{ padding: "10px" }}>Completed On</th>
              <th style={{ padding: "10px" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px" }}>{row.product}</td>
                  <td style={{ padding: "10px" }}>{row.mission}</td>
                  <td style={{ padding: "10px" }}>{row.code}</td>
                  <td style={{ padding: "10px" }}>{row.location}</td>
                  <td style={{ padding: "10px" }}>{row.status}</td>
                  <td style={{ padding: "10px" }}>{row.inventoryAction}</td>
                  <td style={{ padding: "10px" }}>{new Date(row.completedOn).toLocaleString()}</td>
                  <td style={{ padding: "10px" }}>{row.action}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: "1rem" }}>
                  No matching results found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Download Button (Fixed Bottom-Right) */}
        <button
          style={{
            position: "absolute",
            bottom: "15px",
            right: "20px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            backgroundColor: "#000102ff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "0.45rem 0.9rem",
            cursor: "pointer",
            fontWeight: "500",
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
            transition: "0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#616468ff")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#000102ff")}
        >
          <FaDownload /> Download Inventory
        </button>
      </div>
    </div>
  );
}
