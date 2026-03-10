
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import LeftNav from "../../components/common/LeftNav";
import TopNav from "../../components/common/TopNav";
import "../../assets/styles/CRMOpenLead.css";
import leadleft from "../../assets/img/lead-left.svg";
import billingfilter from '../../assets/img/billingfilter.svg'
import billinginvoice from '../../assets/img/billinginvoice.svg'

export default function BillingSummary() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [show, setShow] = useState(false);
    const [openIndex, setOpenIndex] = useState(0);
    const [selected, setSelected] = useState("thisYear");
    const [activeTab, setActiveTab] = useState("Leads");

    const toggleInvoice = (i) => {
        setOpenIndex(openIndex === i ? null : i);
    };
    return (
        <div className="d-flex">
            <LeftNav />
            <div className="main-content flex-grow-1">
                <TopNav />
                <div className="p-3">
                    <div className="crm-openlead-container p-4">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5 style={{ fontSize: "18px", fontWeight: "600px", fontFamily: "Poppins", color: "#262626" }}><img
                                src={leadleft}
                                className="me-2"
                                alt="back"
                                style={{ cursor: "pointer" }}
                                onClick={() => navigate(-1)}
                            /> Billing Summary</h5>

                        </div>
                        <div  >

                            <div >
                                <h5 style={{ fontWeight: "600", marginBottom: "15px" }}>MemberShip</h5>
                                <div
                                    style={{
                                        background: "#f0faf7",
                                        borderRadius: "10px",
                                        padding: "15px"
                                    }}
                                >
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            marginBottom: "10px"
                                        }}
                                    >
                                        <span style={{ fontWeight: "600" }}>Premium Plan</span>
                                        <span
                                            style={{
                                                background: "#d4f5dd",
                                                color: "#198754",
                                                fontSize: "12px",
                                                fontWeight: "600",
                                                padding: "4px 10px",
                                                borderRadius: "20px"
                                            }}
                                        >
                                            Active
                                        </span>
                                    </div>
                                    <div className="mb-3 mt-2"
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                        }}
                                    >
                                        <p
                                            style={{
                                                fontSize: "15px",
                                                fontWeight: 600,
                                                fontFamily: "Manrope",
                                                color: "#666666",
                                                margin: 0,
                                            }}
                                        >
                                            Days Remaining
                                        </p>

                                        <p
                                            style={{
                                                fontSize: "15px",
                                                fontWeight: 600,
                                                fontFamily: "Manrope",
                                                color: "#000000",
                                                margin: 0,
                                            }}
                                        >
                                            203 + 30 Days
                                        </p>
                                    </div>

                                    {/* Progress Bar */}
                                    <div
                                        style={{
                                            background: "#eaeaea",
                                            borderRadius: "5px",
                                            height: "6px",
                                            overflow: "hidden",
                                            marginBottom: "10px"
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: "65%",
                                                background: "#28a745",
                                                height: "6px",
                                                borderRadius: "5px"
                                            }}
                                        ></div>
                                    </div>
                                    <p style={{
                                        fontSize: "14px",
                                        fontWeight: 500,
                                        fontFamily: "Manrope",
                                        color: "#666666",
                                        margin: 0,
                                    }}>
                                        Renewal on June 10, 2025
                                    </p>
                                </div>
                            </div>

                            {/* Upgrade Button */}
                            <div
                                style={{
                                    padding: "20px",
                                    borderTop: "1px solid #eee",
                                    display: "flex",
                                    justifyContent: "flex-end"
                                }}
                            >
                                <button
                                    style={{
                                        background: "linear-gradient(90deg, #6f70fa 0%, #7367f0 100%)",
                                        border: "none",
                                        color: "#fff",
                                        fontWeight: "600",
                                        padding: "10px 20px",
                                        borderRadius: "10px",
                                        cursor: "pointer",
                                        width: "290px"
                                    }}
                                    onClick={() => {
                                        navigate('/builder-subscription')
                                    }}
                                >
                                    Upgrade Package
                                </button>
                            </div>
                            <div
                                style={{

                                    borderRadius: "12px",
                                    border: "1px solid #E2E4E9", // ✅ Correct way
                                    padding: "20px",
                                    fontFamily: "Arial, sans-serif",

                                }}
                            >
                                <h4 style={{ fontWeight: "600", marginBottom: "20px" }}>Invoices</h4>

                                {/* Toggle Buttons */}
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    {/* Tabs */}
                                    <div className="crm-tabs d-flex align-items-center">
                                        <button
                                            className={`crm-tab ${activeTab === "Leads" ? "active" : ""}`}
                                            onClick={() => setActiveTab("Leads")}
                                        >
                                            This Year
                                        </button>
                                        <button
                                            className={`crm-tab ${activeTab === "Invoices" ? "active" : ""}`}
                                            onClick={() => setActiveTab("Invoices")}
                                        >
                                            Previous Year
                                        </button>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="d-flex gap-2">

                                        <img src={billinginvoice} alt="add" width="40px" height="40px" />




                                        <img src={billingfilter} alt="filter" width="40px" height="40px" />



                                    </div>
                                </div>

                                {/* Invoice List */}
                                <div className="mt-4">
                                    {[
                                        { id: "Inv-Dec25", date: "Feb 01, 2025", amount: "₹ 4,999", status: "Free" },
                                        { id: "Inv-Nov25", date: "Feb 01, 2025", amount: "₹ 4,999", status: "Paid" },
                                        { id: "Inv-Oct25", date: "Feb 01, 2025", amount: "₹ 4,999", status: "Paid" },
                                        { id: "Inv-Sep25", date: "Feb 01, 2025", amount: "₹ 4,999", status: "Paid" },
                                        { id: "Inv-Aug25", date: "Feb 01, 2025", amount: "₹ 4,999", status: "Paid" },
                                    ].map((invoice, index) => (
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                padding: "15px",
                                                border: "1px solid #eee",
                                                borderRadius: "10px",
                                                marginBottom: "12px",
                                                background: "#fff",
                                                alignItems: "center",
                                            }}
                                        >

                                            <div style={{ display: "flex", flexDirection: "column" }}>
                                                {/* Top row: Invoice ID */}
                                                <div style={{ fontWeight: "600" }}>{invoice.id}</div>


                                                <div
                                                    style={{
                                                        display: "flex",
                                                        justifyContent: "flex-start",
                                                        alignItems: "center",
                                                        gap: "20px",
                                                        fontSize: "13px",
                                                        color: "#777",
                                                        marginTop: "4px",
                                                    }}
                                                >
                                                    <span style={{ marginRight: "40px" }}>{invoice.date}</span>
                                                    <span style={{ fontWeight: "600", color: "#000", marginTop: "-20px" }}>{invoice.amount}</span>
                                                </div>
                                            </div>

                                            {/* Right: Status vertically centered */}
                                            <div style={{ alignSelf: "center" }}>
                                                <span
                                                    style={{
                                                        fontSize: "13px",
                                                        fontWeight: "600",
                                                        padding: "4px 10px",
                                                        borderRadius: "6px",
                                                        background:
                                                            invoice.status === "Paid"
                                                                ? "rgba(25, 135, 84, 0.1)"
                                                                : "rgba(111, 112, 250, 0.1)",
                                                        color: invoice.status === "Paid" ? "#198754" : "#6f70fa",
                                                    }}
                                                >
                                                    {invoice.status}
                                                </span>
                                            </div>
                                        </div>


                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
