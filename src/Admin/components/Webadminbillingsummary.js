import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LeftNav from "../components/common/LeftNav";
import TopNav from "../components/common/TopNav";
import "../assets/styles/Webadminbillingsummary.css";
import arrowleftt from "../assets/img/arrowleftt.svg";
import downloadIcon from "../assets/img/export.svg";
import filterIcon from "../assets/img/filter1.svg";
import invoicewebadmin from "../assets/img/invoicewedadmin.svg"
import attachementwebadmin from "../assets/img/attachmentwebadmin.svg"
import close from "../assets/img/close-square.svg";

export default function Webadminbillingsummary() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("This Month");
  const [selectedPeriod, setSelectedPeriod] = useState("This Year");
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [openPicker, setOpenPicker] = useState(false);

  const [expenseForm, setExpenseForm] = useState({
    name: "",
    date: "",
    amount: "",
  });

  const invoices = [
    { id: 1, date: "INV-2025-001", name: "John Smith", amount: "1250.00", status: "Paid", attachment: true },
    { id: 2, date: "INV-2025-001", name: "John Smith", amount: "1250.00", status: "Paid", attachment: true },
    { id: 3, date: "INV-2025-001", name: "John Smith", amount: "1250.00", status: "Paid", attachment: true },
    { id: 4, date: "INV-2025-001", name: "John Smith", amount: "1250.00", status: "Paid", attachment: true },
  ];

  const expenses = [
    { id: 1, title: "CRM Subscription Discount", name: "John Smith", amount: "500.00", status: "Discounted", date: "Jan 15, 2024" },
    { id: 2, title: "CRM Subscription Discount", name: "John Smith", amount: "500.00", status: "Discounted", date: "Jan 15, 2024" },
  ];

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
  };

  const handleAddExpense = () => {
    // Handle add expense logic here
    console.log("Adding expense:", expenseForm, uploadedFile);
    setShowAddExpenseModal(false);
    // Reset form
    setExpenseForm({ name: "", date: "", amount: "" });
    setUploadedFile(null);
  };

  // ScrollDatePicker component (same as Dashboard)
  const ScrollDatePicker = ({ onSave, onCancel }) => {
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const years = Array.from({ length: 20 }, (_, i) => 2020 + i);

    const [selected, setSelected] = useState({ day: 2, month: "Feb", year: 2021 });

    const handleScroll = (e, type) => {
      const index = Math.round(e.target.scrollTop / 40);
      if (type === "day") setSelected({ ...selected, day: days[index] });
      if (type === "month") setSelected({ ...selected, month: months[index] });
      if (type === "year") setSelected({ ...selected, year: years[index] });
    };

    return (
      <div className="custom-scroll-picker-overlay">
        <div className="custom-scroll-picker">
          <div className="picker-columns">
            <div className="picker-highlight" />
            {/* Days */}
            <div className="scroll-column" onScroll={(e) => handleScroll(e, "day")}>
              {days.map((d) => (
                <div key={d} className={d === selected.day ? "active" : ""}>
                  {String(d).padStart(2, "0")}
                </div>
              ))}
            </div>
            {/* Months */}
            <div className="scroll-column" onScroll={(e) => handleScroll(e, "month")}>
              {months.map((m) => (
                <div key={m} className={m === selected.month ? "active" : ""}>
                  {m}
                </div>
              ))}
            </div>
            {/* Years */}
            <div className="scroll-column" onScroll={(e) => handleScroll(e, "year")}>
              {years.map((y) => (
                <div key={y} className={y === selected.year ? "active" : ""}>
                  {y}
                </div>
              ))}
            </div>
          </div>
          <div className="picker-actions">
            <button onClick={onCancel}>Cancel</button>
            <button onClick={() => onSave(selected)}>Save</button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="d-flex">
      <LeftNav />
      <div className="main-content flex-grow-1">
        <TopNav />
        <div className="p-4" >
          <div style={{border:"1px solid #E2E4E9",borderRadius:"10px"}} className="p-4">
            {/* Header */}
            <div className="billing-summary-header">
              <div className="d-flex align-items-center gap-2">
                <button className="billing-back-btn" onClick={() => navigate("/Adminprofile")}>
                  <img src={arrowleftt} alt="back" />
                </button>
                <h1 className="billing-title">Dashboard</h1>
              </div>
              <div className="d-flex align-items-center gap-2">
                <button className="billing-icon-btn">
                  <img src={downloadIcon} alt="download" />
                </button>
                <button className="billing-icon-btn">
                  <img src={filterIcon} alt="filter" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="billing-tabs1">
              <button
                className={`billing-tab ${activeTab === "This Month" ? "active" : ""}`}
                onClick={() => setActiveTab("This Month")}
              >
                This Month
              </button>
              <button
                className={`billing-tab ${activeTab === "Previous Month" ? "active" : ""}`}
                onClick={() => setActiveTab("Previous Month")}
              >
                Previous Month
              </button>
              <button
                className={`billing-tab ${activeTab === "This Year" ? "active" : ""}`}
                onClick={() => setActiveTab("This Year")}
              >
                This Year
              </button>
            </div>

            {/* Stats Cards Row 1 */}
            <div className="billing-stats-row">
              <div className="billing-stat-card">
                <div className="stat-label">Total Invoices</div>
                <div className="stat-value">243</div>
                <div className="stat-change positive">↑ +12.5% vs last month</div>
              </div>
              <div className="billing-stat-card">
                <div className="stat-label">Total Revenue</div>
                <div className="stat-value">24,590.00</div>
                <div className="stat-change positive">↑ +12.5% vs last month</div>
              </div>
              <div className="billing-stat-card">
                <div className="stat-label">Total Expenses</div>
                <div className="stat-value">24,787.00</div>
                <div className="stat-change negative">↑ +12.5% vs last month</div>
              </div>
            </div>

            {/* Stats Cards Row 2 */}
            <div className="billing-stats-row">
              <div className="billing-stat-card">
                <div className="stat-label">Total Invoices</div>
                <div className="stat-value">243</div>
                <div className="stat-change positive">↑ +12.5% vs last month</div>
              </div>
              <div className="billing-stat-card">
                <div className="stat-label">Total Expenses</div>
                <div className="stat-value">24,787.00</div>
                <div className="stat-change positive">↑ +12.5% vs last month</div>
              </div>
            </div>

            {/* Invoices Section */}
            <div className="billing-section">
              <h3 className="section-title">Invoices</h3>
              <div className="billing-invoice-grid">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="billing-item invoice-card">
                    <div className="invoice-left">
                      <div className="invoice-header">
                        <span className="invoice-id">{invoice.date}</span>
                        <span className={`billing-status ${invoice.status.toLowerCase()}`}>
                          {invoice.status}
                        </span>
                      </div>
                      <div className="invoice-name-date">
                        <span className="billing-name">{invoice.name}</span>
                        <span className="invoice-date-small">Jan 15, 2024</span>
                      </div>
                      <div className="billing-price">{invoice.amount}</div>
                    </div>
                    <div className="invoice-right">
                      <div className="invoice-icon-wrapper">
                        <img src={invoicewebadmin} alt="invoice" className="invoice-icon" />
                        <span className="invoice-label">Invoice PDF</span>
                      </div>
                      <div className="invoice-icon-wrapper">
                        <img src={attachementwebadmin} alt="attachment" className="attachment-icon" />
                        <span className="attachment-label">Attachment</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Expenses Section */}
            <div className="billing-section">
              <h3 className="section-title">Expenses</h3>
              <div className="billing-list">
                {expenses.map((expense) => (
                  <div key={expense.id} className="billing-item expense-card">
                    <div className="expense-left">
                      <div className="expense-title">{expense.title}</div>
                      <div className="billing-name">{expense.name}</div>
                      <div className="expense-invoice">
                        <img src={invoicewebadmin} alt="invoice" className="expense-invoice-icon" />
                        <span className="expense-invoice-text">Invoice PDF</span>
                      </div>
                    </div>
                    <div className="expense-right">
                      <span className={`billing-status expense-status ${expense.status.toLowerCase()}`}>
                        {expense.status}
                      </span>
                      <div className="expense-amount">{expense.amount}</div>
                      <div className="expense-date">{expense.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Add Expense Button */}
      <button className="add-expense-btn-fixed" onClick={() => setShowAddExpenseModal(true)}>
        Add Expenses
      </button>

      {/* Add Expense Modal */}
      {showAddExpenseModal && (
        <div className="expense-modal-overlay" onClick={() => setShowAddExpenseModal(false)}>
          <div className="expense-modal" onClick={(e) => e.stopPropagation()}>
            <div className="expense-modal-header">
              <h3 className="expense-modal-title">Add Expense</h3>
              <button className="expense-modal-close" onClick={() => setShowAddExpenseModal(false)}>
              <img src={close} alt="Close" />
              </button>
            </div>

            <div className="expense-modal-body">
              <div className="expense-form-group">
                <label className="expense-label">Expense Name</label>
                <input
                  type="text"
                  className="expense-input"
                  placeholder="Enter Expense Name"
                  value={expenseForm.name}
                  onChange={(e) => setExpenseForm({ ...expenseForm, name: e.target.value })}
                />
              </div>

              <div className="expense-form-group">
                <label className="expense-label">Select Date</label>
                <input
                  type="text"
                  className="expense-input"
                  placeholder="Select Start Date"
                  value={expenseForm.date}
                  onClick={() => setOpenPicker(true)}
                  readOnly
                  style={{ cursor: "pointer" }}
                />
              </div>

              <div className="expense-form-group">
                <label className="expense-label">Amount</label>
                <input
                  type="text"
                  className="expense-input"
                  placeholder="Enter Amount"
                  value={expenseForm.amount}
                  onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                />
              </div>

              <div className="expense-form-group">
                <label className="expense-label">Attach Bill</label>
                <div className="expense-upload-area">
                  {!uploadedFile ? (
                    <>
                      <div className="expense-upload-box">
                        <div className="upload-icon">📁</div>
                        <div className="upload-text">
                          Drag and Drop here or{" "}
                          <label className="upload-link">
                            Choose File
                            <input
                              type="file"
                              accept=".pdf"
                              hidden
                              onChange={handleFileUpload}
                            />
                          </label>
                        </div>
                      </div>
                      <div className="upload-format-text">Supported formats: PDF</div>
                      <div className="upload-size">Max size: 25MB</div>
                    </>
                  ) : (
                    <div className="uploaded-file">
                      <div className="file-info">
                        <span className="file-icon">📄</span>
                        <div className="file-details">
                          <div className="file-name">{uploadedFile.name}</div>
                          <div className="file-size">
                            {(uploadedFile.size / 1024).toFixed(2)} KB
                          </div>
                        </div>
                      </div>
                      <button className="file-remove" onClick={handleRemoveFile}>
                        🗑️
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="expense-modal-footer">
              <button
                className="expense-btn-cancel"
                onClick={() => setShowAddExpenseModal(false)}
              >
                Cancel
              </button>
              <button className="expense-btn-add" onClick={handleAddExpense}>
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Scroll Date Picker */}
      {openPicker && (
        <ScrollDatePicker
          onCancel={() => setOpenPicker(false)}
          onSave={(val) => {
            const formatted = `${val.day}-${val.month}-${val.year}`;
            setExpenseForm({ ...expenseForm, date: formatted });
            setOpenPicker(false);
          }}
        />
      )}
    </div>
  );
}
