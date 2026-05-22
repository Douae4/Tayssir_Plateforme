import React, { useState, useEffect } from 'react';
import { C } from '../../constants/theme';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Btn } from '../../components/ui/Btn';
import { SectionHeader } from '../../components/ui/SectionHeader';

export const AdminVerifications = () => {
  const [reqs, setReqs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchVerifications = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/api/admin/verifications', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setReqs(data.verifications || []);
      }
    } catch (err) {
      console.error("Failed to fetch verifications:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVerifications();
    const interval = setInterval(fetchVerifications, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleVerify = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/admin/verifications/${id}/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (response.ok) {
        // Refresh list
        fetchVerifications();
      } else {
        const errData = await response.json();
        alert(errData.message || "Failed to update verification status.");
      }
    } catch (err) {
      alert("Error occurred while contacting verification server.");
    }
  };

  if (loading) {
    return (
      <Card>
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
          Chargement des demandes de vérification...
        </div>
      </Card>
    );
  }

  const pendingCount = reqs.filter(r => r.verification_status === "pending").length;

  return (
    <Card>
      <SectionHeader 
        title="Demandes de vérification étudiante" 
        action={
          <Badge color={pendingCount > 0 ? "amber" : "green"}>
            {pendingCount} en attente
          </Badge>
        }
      />
      <div style={{ overflowX:"auto" }}>
        {reqs.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            Aucune demande de vérification soumise pour le moment.
          </div>
        ) : (
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
            <thead>
              <tr style={{ background:C.grey50 }}>
                {["Nom / Email","École","Documents","Date Soumission","Statut","Actions"].map(h => (
                  <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontWeight:700, color:C.grey500, fontSize:11, textTransform:"uppercase", letterSpacing:0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reqs.map((r) => {
                const name = r.user ? `${r.user.first_name} ${r.user.last_name}` : "Utilisateur inconnu";
                const email = r.user ? r.user.email : "";
                const date = r.created_at ? new Date(r.created_at).toLocaleDateString('fr-FR') : "N/A";
                const status = r.verification_status;

                // File Links
                const studentCardUrl = r.student_card ? `http://localhost:8000/storage/${r.student_card}` : null;
                const diplomaUrl = r.diploma_file ? `http://localhost:8000/storage/${r.diploma_file}` : null;

                return (
                  <tr key={r.id} style={{ borderBottom:`1px solid ${C.grey50}` }}>
                    <td style={{ padding:"12px 14px" }}>
                      <div style={{ fontWeight:700, color:C.navy }}>{name}</div>
                      <div style={{ fontSize:11, color:C.grey300 }}>{email}</div>
                    </td>
                    <td style={{ padding:"12px 14px", color:C.grey500 }}>{r.school_name}</td>
                    <td style={{ padding:"12px 14px" }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {studentCardUrl && (
                          <a href={studentCardUrl} target="_blank" rel="noreferrer" style={{ color:C.blueBright, fontSize:12, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            📎 Carte Étudiant
                          </a>
                        )}
                        {diplomaUrl && (
                          <a href={diplomaUrl} target="_blank" rel="noreferrer" style={{ color:C.blueBright, fontSize:12, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            📎 Justificatif / Diplôme
                          </a>
                        )}
                      </div>
                    </td>
                    <td style={{ padding:"12px 14px", color:C.grey500, fontSize:12 }}>{date}</td>
                    <td style={{ padding:"12px 14px" }}>
                      <Badge color={status === "approved" ? "green" : status === "pending" ? "amber" : "red"}>
                        {status === "approved" ? "Approuvé" : status === "pending" ? "En attente" : "Rejeté"}
                      </Badge>
                    </td>
                    <td style={{ padding:"12px 14px" }}>
                      {status === "pending" && (
                        <div style={{ display:"flex", gap:6 }}>
                          <Btn variant="primary" small onClick={() => handleVerify(r.id, "approved")}>✓ Approuver</Btn>
                          <Btn variant="danger" small onClick={() => handleVerify(r.id, "rejected")}>✗ Rejeter</Btn>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </Card>
  );
};
