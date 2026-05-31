import React, { useState, useEffect } from 'react';
import { C } from '../../constants/theme';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Btn } from '../../components/ui/Btn';
import { Avatar } from '../../components/ui/Avatar';
import { SectionHeader } from '../../components/ui/SectionHeader';

export const AdminUsers = ({ onNavigate }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [actioningId, setActioningId] = useState(null);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8000/api/admin/users', {
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
      }
    } catch (err) {
      console.error("Error fetching users list:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    const interval = setInterval(fetchUsers, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleSuspend = async (user) => {
    if (user.role === 'admin') {
      alert("Impossible de modifier le compte administrateur principal.");
      return;
    }
    const action = user.status === 'suspended' ? 'unsuspend' : 'suspend';
    const confirmMsg = action === 'suspend' 
      ? `Voulez-vous vraiment suspendre l'utilisateur ${user.first_name} ${user.last_name} ?`
      : `Voulez-vous réactiver l'utilisateur ${user.first_name} ${user.last_name} ?`;
    
    if (!window.confirm(confirmMsg)) return;

    setActioningId(user.id);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8000/api/admin/users/${user.id}/${action}`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        alert(action === 'suspend' ? "Utilisateur suspendu avec succès." : "Utilisateur réactivé.");
        fetchUsers();
      } else {
        const err = await response.json();
        alert(err.message || "L'action a échoué.");
      }
    } catch (err) {
      alert("Erreur de connexion.");
    } finally {
      setActioningId(null);
    }
  };

  const filteredUsers = users.filter(u => {
    const fullName = `${u.first_name || ''} ${u.last_name || ''}`.toLowerCase();
    const email = (u.email || '').toLowerCase();
    const query = search.toLowerCase();
    return fullName.includes(query) || email.includes(query);
  });

  return (
    <Card>
      <SectionHeader 
        title="Gestion des Utilisateurs" 
        action={
          <input 
            placeholder="🔍 Rechercher un utilisateur..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ border: `1.5px solid ${C.grey100}`, borderRadius: 8, padding: "6px 12px", fontSize: 12, outline: "none", fontFamily: "inherit", width: '220px' }}
          />
        }
      />
      
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-muted)' }}>
          Chargement de la liste des utilisateurs...
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: C.grey50 }}>
                {["Utilisateur", "Rôle", "Statut", "Inscrit le", "Actions"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: C.grey500, fontSize: 11, textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-muted)' }}>
                    Aucun utilisateur trouvé.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u, i) => {
                  const initials = `${u.first_name?.[0] || ''}${u.last_name?.[0] || ''}`.toUpperCase() || 'US';
                  const dateStr = u.created_at ? new Date(u.created_at).toLocaleDateString('fr-FR') : 'N/A';
                  
                  return (
                    <tr key={u.id} style={{ borderBottom: `1px solid ${C.grey50}` }}>
                      <td style={{ padding: "12px 14px" }}>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          {u.avatar ? (
                            <img src={u.avatar} alt="avatar" style={{ width: 30, height: 30, borderRadius: '50%', objectFit: 'cover' }} />
                          ) : (
                            <Avatar initials={initials} size={30} bg={[C.blueBright, C.gold, "#7C3AED", C.green, C.red][i % 5]} />
                          )}
                          <div>
                            <div 
                               onClick={() => {
                                 if (onNavigate && u.role === 'student') {
                                   onNavigate('student-profile', u.id);
                                 }
                               }}
                               style={{ 
                                 fontWeight: 700, 
                                 color: u.role === 'student' ? C.blueBright : C.navy, 
                                 cursor: u.role === 'student' ? 'pointer' : 'default',
                                 textDecoration: u.role === 'student' ? 'underline' : 'none'
                               }}
                             >
                               {u.first_name} {u.last_name}
                             </div>
                            <div style={{ fontSize: 10, color: C.grey300 }}>{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "12px 14px" }}>
                        <Badge color={u.role === "client" ? "gold" : u.role === "admin" ? "red" : "blue"}>
                          {u.role === 'admin' ? 'Admin' : u.role === 'client' ? 'Client' : 'Freelance'}
                        </Badge>
                      </td>
                      <td style={{ padding: "12px 14px" }}>
                        <Badge color={u.status === "active" ? "green" : u.status === "suspended" ? "red" : "amber"}>
                          {u.status === 'active' ? 'Actif' : u.status === 'suspended' ? 'Suspendu' : 'En attente'}
                        </Badge>
                      </td>
                      <td style={{ padding: "12px 14px", color: C.grey300, fontSize: 12 }}>{dateStr}</td>
                      <td style={{ padding: "12px 14px" }}>
                        {u.role !== 'admin' && (
                          <Btn 
                            variant={u.status === 'suspended' ? 'primary' : 'danger'} 
                            small 
                            disabled={actioningId === u.id}
                            onClick={() => handleToggleSuspend(u)}
                          >
                            {actioningId === u.id ? "En cours..." : (u.status === 'suspended' ? 'Débloquer' : 'Suspendre')}
                          </Btn>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};
