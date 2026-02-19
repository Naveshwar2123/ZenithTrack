const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function verifyRBAC() {
    try {
        console.log('🔄 Starting RBAC Verification...');

        // 1. Register User A (Admin)
        const userA = {
            name: 'User A',
            email: `usera_${Date.now()}@example.com`,
            password: 'password123'
        };
        console.log(`👤 Registering User A (${userA.email})...`);
        const resA = await axios.post(`${API_URL}/auth/register`, userA);
        const tokenA = resA.data.token;
        console.log('✅ User A Registered.');

        // 2. Register User B (Intruder)
        const userB = {
            name: 'User B',
            email: `userb_${Date.now()}@example.com`,
            password: 'password123'
        };
        console.log(`👤 Registering User B (${userB.email})...`);
        const resB = await axios.post(`${API_URL}/auth/register`, userB);
        const tokenB = resB.data.token;
        console.log('✅ User B Registered.');

        // 3. User A creates a Workspace
        console.log('🏠 User A creating "Secret Base"...');
        const resWS = await axios.post(`${API_URL}/workspaces`, {
            name: 'Secret Base',
            description: 'Top Secret'
        }, {
            headers: { Authorization: `Bearer ${tokenA}` }
        });
        const workspaceId = resWS.data._id;
        console.log(`✅ Workspace created: ${workspaceId}`);

        // 4. User B tries to access User A's Workspace
        console.log('🕵️ User B attempting to access "Secret Base"...');
        try {
            await axios.get(`${API_URL}/workspaces/${workspaceId}`, {
                headers: { Authorization: `Bearer ${tokenB}` }
            });
            console.error('❌ RBAC FAIL: User B validly accessed User A\'s workspace!');
        } catch (err) {
            if (err.response && err.response.status === 403) {
                console.log('✅ RBAC SUCCESS: Access Denied (403 Forbidden) as expected.');
            } else {
                console.error(`❌ Unexpected Error: ${err.message}`);
                console.log(err.response?.data);
            }
        }

        // 5. User B tries to add a resource to User A's Workspace
        console.log('📝 User B attempting to add resource to "Secret Base"...');
        try {
            await axios.post(`${API_URL}/workspaces/${workspaceId}/resources`, {
                title: 'Hacked Note',
                type: 'note',
                content: 'I am here'
            }, {
                headers: { Authorization: `Bearer ${tokenB}` }
            });
            console.error('❌ RBAC FAIL: User B added resource to User A\'s workspace!');
        } catch (err) {
            if (err.response && err.response.status === 403) {
                console.log('✅ RBAC SUCCESS: Create Resource Denied (403 Forbidden) as expected.');
            } else {
                console.error(`❌ Unexpected Error: ${err.message}`);
            }
        }

        console.log('🏁 Verification Complete.');
    } catch (err) {
        console.error('❌ Verification Script Failed:', err.message);
        if (err.response) console.log(err.response.data);
    }
}

verifyRBAC();
