document.addEventListener('DOMContentLoaded', function() {
    // --- Global Variables & Helper Functions ---
    // Use sessionStorage for current user to clear on browser close, or localStorage for persistence
    let currentUser = JSON.parse(sessionStorage.getItem('currentUser')); 
    const API_BASE_URL = 'http://localhost:3000/api'; // Your backend server URL

    // Function to update currentUser and sessionStorage
    function updateCurrentUser(user) {
        currentUser = user;
        sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        console.log('currentUser updated:', currentUser); // DEBUG
    }

    // --- Navigation & UI ---
    
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // --- Language Selector ---
    const langSelector = document.getElementById('lang-selector');
    if (langSelector) {
        langSelector.addEventListener('change', function() {
            const selectedLang = this.value;
            changeLanguage(selectedLang);
        });
    }

    function changeLanguage(lang) {
        const translations = {
            'en': {
                'home': 'Home',
                'about': 'About',
                'features': 'Features',
                'contact': 'Contact',
                'login': 'Login',
                'hero_title': 'Empowering Women, Building Future',
                'hero_desc': 'Join the Mahila Bachat Gat revolution. Manage finances, learn new skills, and access government schemes easily.',
                'join_now': 'Join Now',
                'learn_more': 'Learn More',
                'features_title': 'Our Key Features',
                'feat_finance': 'Financial Tracking',
                'feat_finance_desc': 'Easy management of Bachat Gat savings, loans, and EMI tracking.',
                'feat_edu': 'Education & Skills',
                'feat_edu_desc': 'Access digital literacy lessons and skill development courses.',
                'feat_schemes': 'Government Schemes',
                'feat_schemes_desc': 'Stay updated with the latest government schemes for women.',
                'feat_community': 'Community',
                'feat_community_desc': 'Connect with other members and stay informed about meetings.',
                'about_title': 'About Us',
                'about_desc': 'Mahila Shakti is a platform dedicated to the empowerment of women in rural and semi-urban areas. We believe that financial independence and education are the keys to a better future. Our platform connects Self-Help Groups (Bachat Gats), NGOs, and Government bodies to create a seamless ecosystem for growth.',
                'contact_title': 'Contact Us',
                'contact_desc': 'Have questions? Reach out to us.',
                'send_msg': 'Send Message',
                'login_title': 'Login to Your Account',
                'phone_email': 'Phone Number / Email',
                'password': 'Password',
                'new_here': 'New here?',
                'create_account': 'Create an account'
            },
            'mr': {
                'home': 'मुख्यपृष्ठ',
                'about': 'आमच्याबद्दल',
                'features': 'वैशिष्ट्ये',
                'contact': 'संपर्क',
                'login': 'लॉगिन',
                'hero_title': 'महिला सक्षमीकरण, भविष्याची उभारणी',
                'hero_desc': 'महिला बचत गट क्रांतीमध्ये सामील व्हा. आर्थिक व्यवस्थापन करा, नवीन कौशल्ये शिका आणि सरकारी योजनांचा लाभ घ्या.',
                'join_now': 'आता सामील व्हा',
                'learn_more': 'अधिक जाणून घ्या',
                'features_title': 'आमची प्रमुख वैशिष्ट्ये',
                'feat_finance': 'आर्थिक ट्रॅकिंग',
                'feat_finance_desc': 'बचत गट बचत, कर्ज आणि ईएमआय ट्रॅकिंगचे सुलभ व्यवस्थापन.',
                'feat_edu': 'शिक्षण आणि कौशल्ये',
                'feat_edu_desc': 'डिजिटल साक्षरता धडे आणि कौशल्य विकास अभ्यासक्रमांमध्ये प्रवेश करा.',
                'feat_schemes': 'सरकारी योजना',
                'feat_schemes_desc': 'महिलांसाठी नवीनतम सरकारी योजनांसह अद्यतनित रहा.',
                'feat_community': 'समुदाय',
                'feat_community_desc': 'इतर सदस्यांशी कनेक्ट व्हा आणि मीटिंगबद्दल माहिती मिळवा.',
                'about_title': 'आमच्याबद्दल',
                'about_desc': 'महिला शक्ती हे ग्रामीण आणि निमशहरी भागातील महिलांच्या सक्षमीकरणासाठी समर्पित एक व्यासपीठ आहे. आमचा विश्वास आहे की आर्थिक स्वातंत्र्य आणि शिक्षण हे चांगल्या भविष्याची गुरुकिल्ली आहेत. आमचे व्यासपीठ बचत गट, स्वयंसेवी संस्था आणि सरकारी संस्थांना वाढीसाठी एक अखंड परिसंस्था तयार करण्यासाठी जोडते.',
                'contact_title': 'संपर्क साधा',
                'contact_desc': 'काही प्रश्न आहेत? आमच्याशी संपर्क साधा.',
                'send_msg': 'संदेश पाठवा',
                'login_title': 'तुमच्या खात्यात लॉगिन करा',
                'phone_email': 'फोन नंबर / ईमेल',
                'password': 'पासवर्ड',
                'new_here': 'नवीन आहात?',
                'create_account': 'खाते तयार करा'
            },
            'hi': {
                'home': 'होम',
                'about': 'हमारे बारे में',
                'features': 'विशेषताएं',
                'contact': 'संपर्क',
                'login': 'लॉगिन',
                'hero_title': 'महिला सशक्तिकरण, भविष्य का निर्माण',
                'hero_desc': 'महिला बचत गट क्रांति में शामिल हों। वित्त प्रबंधन करें, नए कौशल सीखें और सरकारी योजनाओं तक आसानी से पहुंचें।',
                'join_now': 'अभी शामिल हों',
                'learn_more': 'और जानें',
                'features_title': 'हमारी प्रमुख विशेषताएं',
                'feat_finance': 'वित्तीय ट्रैकिंग',
                'feat_finance_desc': 'बचत गट बचत, ऋण और ईएमआय ट्रैकिंग का आसान प्रबंधन।',
                'feat_edu': 'शिक्षा और कौशल',
                'feat_edu_desc': 'डिजिटल साक्षरता पाठ और कौशल विकास पाठ्यक्रमों तक पहुंचें।',
                'feat_schemes': 'सरकारी योजनाएं',
                'feat_schemes_desc': 'महिलाओं के लिए नवीनतम सरकारी योजनाओं के साथ अपडेट रहें।',
                'feat_community': 'समुदाय',
                'feat_community_desc': 'अन्य सदस्यों के साथ जुड़ें और बैठकों के बारे में सूचित रहें।',
                'about_title': 'हमारे बारे में',
                'about_desc': 'महिला शक्ति ग्रामीण और अर्ध-शहरी क्षेत्रों में महिलाओं के सशक्तिकरण के लिए समर्पित एक मंच है। हमारा मानना है कि वित्तीय स्वतंत्रता और शिक्षा बेहतर भविष्य की कुंजी हैं। हमारा मंच विकास के लिए एक सहज पारिस्थितिकी तंत्र बनाने के लिए स्वयं सहायता समूहों (बचत गट), गैर सरकारी संगठनों और सरकारी निकायों को जोड़ता है।',
                'contact_title': 'संपर्क करें',
                'contact_desc': 'कोई प्रश्न हैं? हमसे संपर्क करें।',
                'send_msg': 'संदेश भेजें',
                'login_title': 'अपने खाते में लॉगिन करें',
                'phone_email': 'फ़ोन नंबर / ईमेल',
                'password': 'पासवर्ड',
                'new_here': 'नये हैं?',
                'create_account': 'खाता बनाएं'
            }
        };

        const elements = document.querySelectorAll('[data-lang-key]');
        elements.forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
    }

    // --- Login System (Connects to Backend) ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const loginId = document.getElementById('loginId').value;
            const password = document.getElementById('loginPassword').value;

            try {
                const response = await fetch(`${API_BASE_URL}/login`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ loginId, password }),
                });

                const data = await response.json();

                if (response.ok) {
                    updateCurrentUser(data.user); // Store user data from backend
                    window.location.href = 'dashboard.html';
                } else {
                    alert(data.error || 'Login failed. Please check your credentials.');
                }
            } catch (error) {
                console.error('Login error:', error);
                alert('An error occurred during login. Please try again.');
            }
        });
    }

    // --- Signup System (Connects to Backend) ---
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const name = document.getElementById('signupName').value;
            const phone = document.getElementById('signupPhone').value;
            const email = document.getElementById('signupEmail').value;
            const role = document.getElementById('signupRole').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            try {
                const response = await fetch(`${API_BASE_URL}/users`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ name, phone, email, password_hash: password, role }), // password_hash is plain text for now
                });

                const data = await response.json();

                if (response.ok) {
                    alert("Account created successfully! Please login.");
                    window.location.href = 'index.html#login';
                } else {
                    alert(data.error || 'Signup failed. Please try again.');
                }
            } catch (error) {
                console.error('Signup error:', error);
                alert('An error occurred during signup. Please try again.');
            }
        });
    }

    // --- Dashboard Logic ---
    
    // Check Login Status & Role
    // This block runs on all dashboard-related pages
    if (window.location.pathname.includes('dashboard.html') || 
        window.location.pathname.includes('members.html') || 
        window.location.pathname.includes('finances.html') || 
        window.location.pathname.includes('education.html') || 
        window.location.pathname.includes('schemes.html') || 
        window.location.pathname.includes('community.html')) {
        
        if (!currentUser) {
            alert('Please login first!');
            window.location.href = 'index.html';
            return;
        }

        // Update Profile Name
        const userProfileName = document.getElementById('user-profile-name');
        if (userProfileName) userProfileName.textContent = currentUser.name;

        // Update Role Display if exists (e.g. in Finances sidebar)
        const userRoleDisplay = document.getElementById('user-role-display');
        if (userRoleDisplay) userRoleDisplay.textContent = currentUser.role.toUpperCase();

        // Admin Only Content
        const adminOnlyElements = document.querySelectorAll('.admin-only');
        if (currentUser.role !== 'ADMIN') { // Role from DB is uppercase
            adminOnlyElements.forEach(el => el.style.display = 'none');
        } else {
            adminOnlyElements.forEach(el => el.style.display = 'block');
        }
    }

    // --- Profile Modal ---
    const profileIcon = document.querySelector('.user-profile');
    
    // Create Profile Modal HTML dynamically
    const profileModalHTML = `
    <div id="profile-modal" class="modal">
        <div class="modal-content" style="text-align: center;">
            <span class="close-profile-modal" style="position: absolute; top: 10px; right: 15px; font-size: 1.5rem; cursor: pointer;">&times;</span>
            <h2 style="color: var(--primary-color); margin-bottom: 20px;">User Profile</h2>
            <div style="font-size: 4rem; color: var(--primary-color); margin-bottom: 15px;"><i class="fas fa-user-circle"></i></div>
            <div style="text-align: left; margin: 0 auto; max-width: 300px;">
                <p><strong>Name:</strong> <span id="p-name"></span></p>
                <p><strong>Role:</strong> <span id="p-role"></span></p>
                <p><strong>Phone:</strong> <span id="p-phone"></span></p>
                <p><strong>Email:</strong> <span id="p-email"></span></p>
            </div>
            <button id="logout-btn" style="margin-top: 20px; background: #e74c3c; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">Logout</button>
        </div>
    </div>`;
    
    // Only append if not already present
    if (!document.getElementById('profile-modal')) {
        document.body.insertAdjacentHTML('beforeend', profileModalHTML);
    }

    const profileModal = document.getElementById('profile-modal');
    const closeProfileModal = document.querySelector('.close-profile-modal');
    const logoutBtn = document.getElementById('logout-btn');

    if (profileIcon) {
        profileIcon.addEventListener('click', function() {
            if (currentUser) {
                document.getElementById('p-name').textContent = currentUser.name;
                document.getElementById('p-role').textContent = currentUser.role; // Role from DB is uppercase
                document.getElementById('p-phone').textContent = currentUser.phone;
                document.getElementById('p-email').textContent = currentUser.email;
                profileModal.style.display = 'block';
            }
        });
    }

    if (closeProfileModal) {
        closeProfileModal.addEventListener('click', function() {
            profileModal.style.display = 'none';
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            sessionStorage.removeItem('currentUser'); // Clear user data
            window.location.href = 'index.html';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target == profileModal) {
            profileModal.style.display = 'none';
        }
    });


    // --- Member Management (Connects to Backend) ---
    const membersGrid = document.querySelector('.members-grid');
    
    if (membersGrid) {
        let members = []; // Will be fetched from DB

        async function fetchAndRenderMembers() {
            try {
                const response = await fetch(`${API_BASE_URL}/users`);
                const data = await response.json();
                members = data; // Update local members array
                renderMembers();
            } catch (error) {
                console.error('Error fetching members:', error);
                // Optionally display an error message to the user
            }
        }

        function renderMembers() {
            membersGrid.innerHTML = ''; // Clear existing members
            
            if (!members || members.length === 0) {
                membersGrid.innerHTML = '<p>No members found.</p>';
                return;
            }

            members.forEach(member => {
                // Only render members, not admins or NGOs for this grid
                if (member.role === 'MEMBER') { 
                    
                    // SAFELY parse the numbers. MySQL DECIMAL sometimes returns as strings in Node.js
                    const savings = parseFloat(member.total_savings) || 0;
                    const loan = parseFloat(member.active_loan) || 0;
                    
                    const card = document.createElement('div');
                    card.className = 'member-card';
                    card.innerHTML = `
                        <div class="member-avatar"><i class="fas fa-user"></i></div>
                        <h3>${member.name}</h3>
                        <p>Member since ${new Date(member.created_at).getFullYear()}</p>
                        <div class="member-stats">
                            <div class="stat-item">
                                <h4>₹ ${savings.toFixed(2)}</h4>
                                <span>Savings</span>
                            </div>
                            <div class="stat-item">
                                <h4>₹ ${loan.toFixed(2)}</h4>
                                <span>Loan</span>
                            </div>
                        </div>
                    `;
                    membersGrid.appendChild(card);
                }
            });
        }

        // Fetch members when the page loads
        fetchAndRenderMembers();

        // Add New Member (Connects to Backend)
        const addMemberForm = document.getElementById('add-member-form');
        const addMemberModal = document.getElementById('add-member-modal');
        
        if (addMemberForm) {
            addMemberForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                const name = document.getElementById('new-member-name').value;
                const phone = document.getElementById('new-member-phone').value; // Added phone input
                const email = document.getElementById('new-member-email').value; // Added email input
                const savings = document.getElementById('new-member-savings').value;
                
                // For simplicity, new members added via this form get a default password and MEMBER role
                const defaultPassword = 'password123'; 

                try {
                    const response = await fetch(`${API_BASE_URL}/users`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ 
                            name, 
                            phone, 
                            email, 
                            password_hash: defaultPassword, 
                            role: 'MEMBER',
                            total_savings: parseFloat(savings) // Send initial savings
                        }),
                    });

                    const data = await response.json();

                    if (response.ok) {
                        alert('Member added successfully!');
                        addMemberModal.style.display = 'none';
                        addMemberForm.reset();
                        fetchAndRenderMembers(); // Re-fetch and render members to show the new one
                    } else {
                        alert(data.error || 'Failed to add member.');
                    }
                } catch (error) {
                    console.error('Error adding member:', error);
                    alert('An error occurred while adding member.');
                }
            });
        }
        
        // Modal Toggles for Add Member
        const addMemberBtn = document.getElementById('add-member-btn');
        const closeModal = document.querySelector('.close-modal');
        if (addMemberBtn) addMemberBtn.addEventListener('click', () => addMemberModal.style.display = 'block');
        if (closeModal) closeModal.addEventListener('click', () => addMemberModal.style.display = 'none');
    }

    // --- Chat System ---
    const chatInput = document.querySelector('.chat-input input');
    const chatBtn = document.querySelector('.chat-input button');
    const chatBox = document.querySelector('.chat-box');

    if (chatInput && chatBtn && chatBox) {
        function sendMessage() {
            const text = chatInput.value.trim();
            if (text) {
                const msgDiv = document.createElement('div');
                msgDiv.className = 'message sent';
                msgDiv.textContent = text;
                chatBox.appendChild(msgDiv);
                chatInput.value = '';
                chatBox.scrollTop = chatBox.scrollHeight; // Auto scroll to bottom
            }
        }

        chatBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendMessage();
        });
    }

    // --- Contact Form ---
    const contactFormBtn = document.querySelector('.contact-form button');
    if (contactFormBtn) {
        contactFormBtn.addEventListener('click', function(e) {
            // Only if inputs are filled (simple check)
            const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
            let filled = true;
            inputs.forEach(input => { if(!input.value) filled = false; });
            
            if(filled) {
                alert('Message Sent Successfully!');
                inputs.forEach(input => input.value = '');
            } else {
                alert('Please fill all fields.');
            }
        });
    }

    // --- Scheme Search ---
    const schemeSearchBtn = document.getElementById('scheme-search-btn');
    const schemeSearchInput = document.getElementById('scheme-search-input');
    
    if (schemeSearchBtn && schemeSearchInput) {
        const filterSchemes = () => {
            const filter = schemeSearchInput.value.toUpperCase();
            const cards = document.querySelectorAll('.scheme-card');
            cards.forEach(card => {
                const title = card.querySelector('h3').textContent;
                const desc = card.querySelector('p').textContent;
                if (title.toUpperCase().indexOf(filter) > -1 || desc.toUpperCase().indexOf(filter) > -1) {
                    card.style.display = "";
                } else {
                    card.style.display = "none";
                }
            });
        };
        schemeSearchBtn.addEventListener('click', filterSchemes);
        schemeSearchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') filterSchemes();
        });
    }

    // --- Finances Logic (Connects to Backend) ---
    const loanRequestsTable = document.getElementById('loan-requests-table');
    if (loanRequestsTable) {
        
        // 1. Fetch and Display Loan Requests
        async function fetchAndRenderLoanRequests() {
            console.log('Fetching loan requests...'); // DEBUG
            try {
                const response = await fetch(`${API_BASE_URL}/loan-requests`);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                console.log('Received loan requests:', data); // DEBUG
                renderLoanRequests(data);
            } catch (error) {
                console.error('Error fetching loan requests:', error);
            }
        }

        function renderLoanRequests(requests) {
            loanRequestsTable.innerHTML = '';
            
            if (!requests || requests.length === 0) {
                loanRequestsTable.innerHTML = '<tr><td colspan="5" style="text-align:center;">No pending loan requests.</td></tr>';
                return;
            }

            requests.forEach(req => {
                const amount = parseFloat(req.amount) || 0;
                
                // Determine CSS class based on status
                let statusClass = 'status-pending';
                if (req.status === 'APPROVED') statusClass = 'status-paid';
                if (req.status === 'REJECTED') statusClass = 'status-overdue';

                const row = document.createElement('tr');
                row.className = 'animate__animated animate__fadeInUp';
                row.innerHTML = `
                    <td data-label="Member Name">${req.user_name}</td>
                    <td data-label="Amount">${amount.toFixed(2)}</td>
                    <td data-label="Purpose">${req.purpose}</td>
                    <td data-label="EMI">${Math.round(amount/12)}</td>
                    <td data-label="Action">
                        ${currentUser.role === 'ADMIN' && req.status === 'PENDING' ? `
                            <button class="action-btn btn-approve" data-id="${req.id}">Approve</button>
                            <button class="action-btn btn-reject" data-id="${req.id}">Reject</button>
                        ` : `<span class="${statusClass}">${req.status}</span>`}
                    </td>
                `;
                loanRequestsTable.appendChild(row);
            });

            // Add event listeners to dynamically created approve/reject buttons
            if (currentUser.role === 'ADMIN') {
                document.querySelectorAll('.btn-approve').forEach(btn => {
                    btn.addEventListener('click', () => handleLoanStatusUpdate(btn.getAttribute('data-id'), 'APPROVED'));
                });
                document.querySelectorAll('.btn-reject').forEach(btn => {
                    btn.addEventListener('click', () => handleLoanStatusUpdate(btn.getAttribute('data-id'), 'REJECTED'));
                });
            }
        }

        // Fetch on load
        fetchAndRenderLoanRequests();

        // 2. Handle Loan Request Submission
        const loanForm = document.getElementById('loan-form');
        const loanModal = document.getElementById('loan-modal');
        const applyLoanBtn = document.getElementById('apply-loan-btn');
        const loanNameInput = document.getElementById('loan-name');

        if (loanForm && currentUser) {
            // Auto-fill name if it's a member applying
            if (currentUser.role === 'MEMBER') {
                loanNameInput.value = currentUser.name;
                loanNameInput.disabled = true; // Prevent changing name
            }

            // Open/Close logic handled in finances.html script block, but we add submission here
            loanForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                const amount = document.getElementById('loan-amount').value;
                const purpose = document.getElementById('loan-purpose').value;
                
                console.log('Submitting loan request:', { user_id: currentUser.id, amount: amount, purpose: purpose }); // DEBUG
                try {
                    const response = await fetch(`${API_BASE_URL}/loan-requests`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ 
                            user_id: currentUser.id, 
                            amount: amount, 
                            purpose: purpose 
                        }),
                    });

                    const data = await response.json();

                    if (response.ok) {
                        alert('Loan application submitted successfully!');
                        loanModal.style.display = 'none';
                        loanForm.reset();
                        fetchAndRenderLoanRequests(); // Refresh the table
                    } else {
                        alert(data.error || 'Failed to submit loan request.');
                    }
                } catch (error) {
                    console.error('Error submitting loan request:', error);
                    alert('An error occurred. Please try again.');
                }
            });
        }

        // 3. Handle Admin Approve/Reject
        async function handleLoanStatusUpdate(loanId, status) {
            console.log(`Updating loan ${loanId} to status ${status}...`); // DEBUG
            try {
                const response = await fetch(`${API_BASE_URL}/loan-requests/${loanId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ 
                        status: status,
                        approved_by: currentUser.id 
                    }),
                });

                const data = await response.json();

                if (response.ok) {
                    alert(data.message);
                    fetchAndRenderLoanRequests(); // Refresh table to show new status
                } else {
                    alert(data.error || `Failed to ${status.toLowerCase()} loan.`);
                }
            } catch (error) {
                console.error(`Error updating loan status:`, error);
                alert('An error occurred. Please try again.');
            }
        }
    }
});