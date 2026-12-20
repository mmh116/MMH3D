// ====================================================================
// React Application Start (3D Only Build + Per-Customer Daily Summary)
// ====================================================================

// Helper function to format date to YYYY-MM-DD
const formatDate = (date) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// မြန်မာနေ့အမည် ရရန် function
const getMyanmarDayName = (dateStr) => {
  const days = ["တနင်္ဂနွေ", "တနင်္လာ", "အင်္ဂါ", "ဗုဒ္ဓဟူး", "ကြာသပတေး", "သောကြာ", "စနေ"];
  const d = new Date(dateStr);
  return days[d.getDay()];
};

// Helper function to generate unique 3D permutations (handles repeated digits like "060")
const generate3DPermutations = (digitsString) => {
  const digits = digitsString.split('');
  if (digits.length !== 3) return [];
  const results = new Set();

  const permute = (arr, current = '') => {
    if (current.length === 3) {
      results.add(current);
      return;
    }
    for (let i = 0; i < arr.length; i++) {
      const nextArr = arr.slice(0, i).concat(arr.slice(i + 1));
      permute(nextArr, current + arr[i]);
    }
  };

  permute(digits);
  return Array.from(results);
};

// 3D ပေါက်ဂဏန်း၏ တွဒ် (Tote) ဂဏန်းများကို ထုတ်ပေးမည့် function
const get3DToteNumbers = (winningNumber) => {
  if (!winningNumber || winningNumber.length !== 3 || !/^\d{3}$/.test(winningNumber)) {
    return [];
  }
  const toteSet = new Set();

  generate3DPermutations(winningNumber).forEach(num => {
    if (num !== winningNumber) {
      toteSet.add(num);
    }
  });

  const numVal = parseInt(winningNumber, 10);
  const prevNum = String((numVal - 1 + 1000) % 1000).padStart(3, '0');
  const nextNum = String((numVal + 1) % 1000).padStart(3, '0');

  if (prevNum !== winningNumber) toteSet.add(prevNum);
  if (nextNum !== winningNumber) toteSet.add(nextNum);

  return Array.from(toteSet);
};

// Helper function to generate 3D permutations from >=3 digits for "ခွေ"
const generate3DKwayPermutations = (digitsString) => {
  const uniqueDigits = Array.from(new Set(digitsString.split('')));
  if (uniqueDigits.length < 3) return [];
  const results = new Set();

  for (let i = 0; i < uniqueDigits.length; i++) {
    for (let j = 0; j < uniqueDigits.length; j++) {
      for (let k = 0; k < uniqueDigits.length; k++) {
        if (i !== j && j !== k && i !== k) {
          results.add(`${uniqueDigits[i]}${uniqueDigits[j]}${uniqueDigits[k]}`);
        }
      }
    }
  }
  return Array.from(results);
};

// =================== အသံထွက်ရန် function ===================
const playSuccessSound = () => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;

    const osc1 = audioContext.createOscillator();
    const osc2 = audioContext.createOscillator();
    const gain1 = audioContext.createGain();
    const gain2 = audioContext.createGain();

    osc1.connect(gain1);
    osc2.connect(gain2);
    gain1.connect(audioContext.destination);
    gain2.connect(audioContext.destination);

    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(900, now);
    osc1.frequency.setValueAtTime(850, now + 0.1);
    osc1.frequency.setValueAtTime(950, now + 0.2);
    osc1.frequency.setValueAtTime(900, now + 0.3);

    gain1.gain.setValueAtTime(0.3, now);
    gain1.gain.linearRampToValueAtTime(0.2, now + 0.2);
    gain1.gain.linearRampToValueAtTime(0.01, now + 0.4);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(400, now + 0.05);
    osc2.frequency.setValueAtTime(380, now + 0.15);
    osc2.frequency.setValueAtTime(420, now + 0.25);
    osc2.frequency.setValueAtTime(400, now + 0.35);

    gain2.gain.setValueAtTime(0.2, now + 0.05);
    gain2.gain.linearRampToValueAtTime(0.1, now + 0.25);
    gain2.gain.linearRampToValueAtTime(0.01, now + 0.45);

    osc1.start(now);
    osc2.start(now + 0.05);
    osc1.stop(now + 0.4);
    osc2.stop(now + 0.45);
  } catch (error) {
    console.log("Audio error:", error);
  }
};

// Re-mapping Lucide React icons to simple inline SVGs
const ChevronLeft = ({ size = 20, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m15 18-6-6 6-6"/></svg>;
const ChevronRight = ({ size = 20, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>;
const Plus = ({ size = 28, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 5v14M5 12h14"/></svg>;
const Copy = ({ size = 16, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>;
const Edit = ({ size = 18, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/></svg>;
const Trash2 = ({ size = 18, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>;
const CalendarDays = ({ size = 16, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>;
const BarChart3 = ({ size = 18, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>;
const X = ({ size = 24, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
const User = ({ size = 18, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>;
const ArrowLeft = ({ size = 20, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>;
const Users = ({ size = 18, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const Settings = ({ size = 18, className = '' }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.39a2 2 0 0 0 .73 2.73l.15.08a2 2 0 0 1 1 1.73v.5a2 2 0 0 1-1 1.73l-.15.08a2 2 0 0 0-.73 2.73l.22.39a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2-2l.43-.25a2 2 0 0 1 1-1.73v-.18a2 2 0 0 0 2-2v-.44a2 2 0 0 0-2-2v-.18a2 2 0 0 1-1-1.73l-.43-.25a2 2 0 0 1-2-2l-.15-.08a2 2 0 0 0-.73-2.73l.22-.39a2 2 0 0 0 2.73-.73l.15.08a2 2 0 0 1 2-2z"/><circle cx="12" cy="12" r="3"/></svg>;

// LoadingSpinner Component
const LoadingSpinner = ({ setIsLoading, db, dataIdentifier }) => {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    let currentProgress = 0;
    let intervalId;

    const startProgress = () => {
      intervalId = setInterval(() => {
        currentProgress += 3;
        if (currentProgress > 100) currentProgress = 100;
        setProgress(currentProgress);

        if (currentProgress >= 100 && db && dataIdentifier) {
          clearInterval(intervalId);
          setTimeout(() => setIsLoading(false), 500);
        }
      }, 100);
    };

    const timeout = setTimeout(startProgress, 300);

    return () => {
      if (intervalId) clearInterval(intervalId);
      clearTimeout(timeout);
    };
  }, [db, dataIdentifier, setIsLoading]);

  const rotation = (progress * 3.6) - 90;
  const circleStyle = {
    borderTopColor: '#9333ea',
    borderRightColor: progress > 25 ? '#9333ea' : 'transparent',
    borderBottomColor: progress > 50 ? '#9333ea' : 'transparent',
    borderLeftColor: progress > 75 ? '#9333ea' : 'transparent',
    transform: `rotate(${rotation}deg)`,
    transition: 'all 0.3s ease-out'
  };

  return (
    <div className="relative flex items-center justify-center mb-8">
      <div className="relative w-48 h-48">
        <div className="absolute inset-0 rounded-full border-8 border-gray-200"></div>
        <div className="absolute inset-0 rounded-full border-8 border-transparent" style={circleStyle}></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-5xl font-bold text-purple-600 mb-1 transition-all duration-300">
            {Math.round(progress)}%
          </div>
          <div className="text-sm text-gray-600">ပြင်ဆင်ပြီး</div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [db, setDb] = React.useState(null);
  const [auth, setAuth] = React.useState(null);
  const [userId, setUserId] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isFirebaseReady, setIsFirebaseReady] = React.useState(false);

  const [dataIdentifier, setDataIdentifier] = React.useState(() => {
    return localStorage.getItem('user_data_identifier') || '';
  });
  const [dataIdentifierInput, setDataIdentifierInput] = React.useState(dataIdentifier);
  const [idErrorMessage, setIdErrorMessage] = React.useState('');
  const [showDataIdentifierModal, setShowDataIdentifierModal] = React.useState(false);

  // 💰 Commission Rate (Default 25%), 3D Payout Rate (Default 50,000), & 3D Tote Rate (Default 1,000 per 100)
  const [commissionRate, setCommissionRate] = React.useState(() => {
    const savedRate = localStorage.getItem('commission_rate');
    if (savedRate && parseFloat(savedRate) === 0.15) {
      localStorage.setItem('commission_rate', '0.25');
      return 0.25;
    }
    return savedRate ? parseFloat(savedRate) : 0.25;
  });
  const [commissionRateInput, setCommissionRateInput] = React.useState(() => {
    const savedRate = localStorage.getItem('commission_rate');
    if (savedRate && parseFloat(savedRate) === 0.15) return 25;
    return savedRate ? parseFloat(savedRate) * 100 : 25;
  });

  const [payoutRate3D, setPayoutRate3D] = React.useState(() => {
    const saved3DRate = localStorage.getItem('payout_rate_3d');
    return saved3DRate ? parseInt(saved3DRate, 10) : 50000;
  });
  const [payoutRate3DInput, setPayoutRate3DInput] = React.useState(payoutRate3D);

  const [toteRate3D, setToteRate3D] = React.useState(() => {
    const savedToteRate = localStorage.getItem('tote_rate_3d');
    return savedToteRate ? parseInt(savedToteRate, 10) : 1000;
  });
  const [toteRate3DInput, setToteRate3DInput] = React.useState(toteRate3D);

  const [showSettingsModal, setShowSettingsModal] = React.useState(false);

  // --- Date and 3D Result States ---
  const [currentDate, setCurrentDate] = React.useState(formatDate(new Date()));
  const [threeDResult, setThreeDResult] = React.useState('');
  const [localThreeDResultInput, setLocalThreeDResultInput] = React.useState('');

  // --- Home Page 3D Summary States ---
  const [threeDTotalSales, setThreeDTotalSales] = React.useState(0);
  const [threeDTotalPayout, setThreeDTotalPayout] = React.useState(0);
  const [threeDTotalWinningBetAmountHome, setThreeDTotalWinningBetAmountHome] = React.useState(0);
  const [threeDTotalToteBetAmountHome, setThreeDTotalToteBetAmountHome] = React.useState(0);

  // --- Entry Management States (3D Only) ---
  const [entries, setEntries] = React.useState([]);
  const [inputEntry, setInputEntry] = React.useState('');
  const [customerNameInput, setCustomerNameInput] = React.useState('');

  // --- UI/Modal Control States ---
  const [errorMessage, setErrorMessage] = React.useState('');
  const [showErrorModal, setShowErrorModal] = React.useState(false);
  const [errorDetails, setErrorDetails] = React.useState([]);
  const [showCustomerEntries, setShowCustomerEntries] = React.useState(false);
  const [selectedCustomerForDetail, setSelectedCustomerForDetail] = React.useState('');
  const [showOverallSummary, setShowOverallSummary] = React.useState(false);
  const [showDailySummaryModal, setShowDailySummaryModal] = React.useState(false);
  const [showDatePicker, setShowDatePicker] = React.useState(false);
  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = React.useState(false);
  const [entryToDeleteId, setEntryToDeleteId] = React.useState(null);
  const [showCopyConfirmation, setShowCopyConfirmation] = React.useState(false);

  // --- Per-Customer Daily Summary Modal State ---
  const [showPerCustomerDailySummaryModal, setShowPerCustomerDailySummaryModal] = React.useState(false);
  const [perCustomerSearch, setPerCustomerSearch] = React.useState('');

  // --- Customer Management States ---
  const [showManageCustomersModal, setShowManageCustomersModal] = React.useState(false);
  const [customers, setCustomers] = React.useState([]);
  const [newCustomerName, setNewCustomerName] = React.useState('');
  const [editingCustomerId, setEditingCustomerId] = React.useState(null);
  const [confirmDeleteCustomerModal, setConfirmDeleteCustomerModal] = React.useState(false);
  const [customerToDeleteId, setCustomerToDeleteId] = React.useState(null);

  // --- Navigation State ---
  const [currentPage, setCurrentPage] = React.useState('home');

  // --- Refs ---
  const inputRef = React.useRef(null);
  const fixedInputAreaRef = React.useRef(null);
  const [fixedInputAreaHeight, setFixedInputAreaHeight] = React.useState(0);

  React.useEffect(() => {
    if (fixedInputAreaRef.current) {
      setFixedInputAreaHeight(fixedInputAreaRef.current.offsetHeight);
    }
  }, [fixedInputAreaRef.current, currentPage]);

  // --- Firebase Initialization ---
  React.useEffect(() => {
    const firebaseConfig = typeof window.__firebase_config !== 'undefined' ? window.__firebase_config : {};
    const initialAuthToken = typeof window.__initial_auth_token !== 'undefined' ? window.__initial_auth_token : '';

    if (!firebaseConfig || Object.keys(firebaseConfig).length === 0) {
      console.error("Firebase config is missing. Data persistence will not work.");
      setIsLoading(false);
      return;
    }

    const app = window.firebase.initializeApp(firebaseConfig);
    const database = window.firebase.getFirestore(app);
    const authInstance = window.firebase.getAuth(app);
    setDb(database);
    setAuth(authInstance);

    const unsubscribeAuth = window.firebase.onAuthStateChanged(authInstance, async (user) => {
      if (user) {
        setUserId(user.uid);
        setIsFirebaseReady(true);
      } else {
        try {
          if (initialAuthToken) {
            await window.firebase.signInWithCustomToken(authInstance, initialAuthToken);
          } else {
            await window.firebase.signInAnonymously(authInstance);
            setIsFirebaseReady(true);
          }
        } catch (error) {
          console.error("Firebase Auth Error:", error);
          setErrorMessage("Authentication failed. Please try again.");
        }
      }
    });

    return () => unsubscribeAuth();
  }, []);

  React.useEffect(() => {
    if (dataIdentifier) {
      localStorage.setItem('user_data_identifier', dataIdentifier);
    } else {
      localStorage.removeItem('user_data_identifier');
    }
  }, [dataIdentifier]);

  React.useEffect(() => {
    if (commissionRate) {
      localStorage.setItem('commission_rate', commissionRate.toString());
    }
  }, [commissionRate]);

  React.useEffect(() => {
    if (payoutRate3D) {
      localStorage.setItem('payout_rate_3d', payoutRate3D.toString());
    }
  }, [payoutRate3D]);

  React.useEffect(() => {
    if (toteRate3D) {
      localStorage.setItem('tote_rate_3d', toteRate3D.toString());
    }
  }, [toteRate3D]);

  // --- Firestore Data Fetching (3D Entries & Daily 3D Results) ---
  React.useEffect(() => {
    if (!db || !dataIdentifier) {
      return;
    }

    const appId = typeof window.__app_id !== 'undefined' ? window.__app_id : 'default-app-id';
    const entriesCollectionRef = window.firebase.collection(db, `artifacts/${appId}/data_by_identifier/${dataIdentifier}/entries`);
    const dailyResultDocRef = window.firebase.doc(db, `artifacts/${appId}/data_by_identifier/${dataIdentifier}/dailyResults`, currentDate);
    const customersCollectionRef = window.firebase.collection(db, `artifacts/${appId}/data_by_identifier/${dataIdentifier}/customers`);

    const qEntries = window.firebase.query(
      entriesCollectionRef,
      window.firebase.where('date', '==', currentDate),
      window.firebase.where('type', '==', '3d')
    );
    const unsubscribeEntries = window.firebase.onSnapshot(qEntries, (snapshot) => {
      const fetchedEntries = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      const sortedEntries = fetchedEntries.sort((a, b) => {
        const timeA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : new Date(a.createdAt || 0).getTime();
        const timeB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : new Date(b.createdAt || 0).getTime();
        return timeA - timeB;
      });
      setEntries(sortedEntries);
    }, (error) => {
      console.error("Error fetching 3D entries:", error);
      setErrorMessage("Error loading 3D entries.");
    });

    const unsubscribeResults = window.firebase.onSnapshot(dailyResultDocRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setThreeDResult(data.threeDResult || '');
        setLocalThreeDResultInput(data.threeDResult || '');
      } else {
        setThreeDResult('');
        setLocalThreeDResultInput('');
      }
    }, (error) => {
      console.error("Error fetching 3D daily result:", error);
      setErrorMessage("Error loading 3D daily result.");
    });

    const qCustomers = window.firebase.query(customersCollectionRef);
    const unsubscribeCustomers = window.firebase.onSnapshot(qCustomers, (snapshot) => {
      const fetchedCustomers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCustomers(fetchedCustomers.sort((a, b) => a.name.localeCompare(b.name)));
    }, (error) => {
      console.error("Error fetching master customers:", error);
      setErrorMessage("Error loading customer list.");
    });

    return () => {
      unsubscribeEntries();
      unsubscribeResults();
      unsubscribeCustomers();
      setEntries([]);
      setThreeDResult('');
      setLocalThreeDResultInput('');
    };
  }, [db, dataIdentifier, currentDate]);

  // --- Helper Function to Calculate Total Amount ---
  const calculateTotalAmount = React.useCallback((parsedEntries) => {
    if (!Array.isArray(parsedEntries)) return 0;
    return parsedEntries.reduce((sum, entry) => sum + (entry.amount || 0), 0);
  }, []);

  // --- Helper to Score a Single 3D Bet Against Winning 3D & Tote Numbers ---
  const score3DEntry = React.useCallback((parsedEntries, win3D) => {
    let directBetAmount = 0;
    let directPayout = 0;
    let toteBetAmount = 0;
    let totePayout = 0;

    if (!win3D || win3D.length !== 3 || !Array.isArray(parsedEntries)) {
      return { directBetAmount, directPayout, toteBetAmount, totePayout, totalPayout: 0 };
    }

    const toteNumbers = get3DToteNumbers(win3D);

    parsedEntries.forEach(pe => {
      const amt = pe.amount || 0;
      if (pe.number === win3D) {
        directBetAmount += amt;
        directPayout += (amt / 100) * payoutRate3D;
      } else if (toteNumbers.includes(pe.number)) {
        toteBetAmount += amt;
        totePayout += (amt / 100) * toteRate3D;
      }
    });

    return {
      directBetAmount,
      directPayout,
      toteBetAmount,
      totePayout,
      totalPayout: directPayout + totePayout
    };
  }, [payoutRate3D, toteRate3D]);

  // --- Recalculate Home Page 3D Totals ---
  React.useEffect(() => {
    let totalSales = 0;
    let totalPayout = 0;
    let totalWinningBetAmount = 0;
    let totalToteBetAmount = 0;

    entries.forEach(entry => {
      totalSales += calculateTotalAmount(entry.parsedEntries);
      if (threeDResult && threeDResult.length === 3) {
        const sc = score3DEntry(entry.parsedEntries, threeDResult);
        totalPayout += sc.totalPayout;
        totalWinningBetAmount += sc.directBetAmount;
        totalToteBetAmount += sc.toteBetAmount;
      }
    });

    setThreeDTotalSales(totalSales);
    setThreeDTotalPayout(totalPayout);
    setThreeDTotalWinningBetAmountHome(totalWinningBetAmount);
    setThreeDTotalToteBetAmountHome(totalToteBetAmount);
  }, [entries, threeDResult, score3DEntry, calculateTotalAmount]);

  // --- Calculate Daily 3D Summaries Per Customer (No Commission in Per-Customer Net) ---
  const calculateCustomerDailySummaries = React.useCallback((allEntries) => {
    const grouped = {};

    allEntries.forEach(entry => {
      if (!grouped[entry.customerName]) {
        grouped[entry.customerName] = {
          totalSales: 0,
          totalPayout: 0,
          directPayout: 0,
          totePayout: 0,
          netProfitLoss: 0,
          entries: [],
          winningNumber: null,
          winningBetAmount: 0,
          toteBetAmount: 0
        };
      }

      grouped[entry.customerName].totalSales += calculateTotalAmount(entry.parsedEntries);

      if (threeDResult && threeDResult.length === 3) {
        const sc = score3DEntry(entry.parsedEntries, threeDResult);
        grouped[entry.customerName].totalPayout += sc.totalPayout;
        grouped[entry.customerName].directPayout += sc.directPayout;
        grouped[entry.customerName].totePayout += sc.totePayout;
        grouped[entry.customerName].winningNumber = threeDResult;
        grouped[entry.customerName].winningBetAmount += sc.directBetAmount;
        grouped[entry.customerName].toteBetAmount += sc.toteBetAmount;
      }

      grouped[entry.customerName].entries.push(entry);
    });

    Object.keys(grouped).forEach(customerName => {
      const customerData = grouped[customerName];
      customerData.netProfitLoss = customerData.totalSales - customerData.totalPayout;
    });

    return grouped;
  }, [calculateTotalAmount, threeDResult, score3DEntry]);

  const customerDailySummaries = calculateCustomerDailySummaries(entries);

  // --- Sorted List for တစ်ဦးချင်း ရက်ချုပ် ---
  const perCustomerDailyList = React.useMemo(() => {
    const query = perCustomerSearch.trim().toLowerCase();
    return Object.entries(customerDailySummaries)
      .map(([customerName, data]) => ({ customerName, ...data }))
      .filter(item => !query || item.customerName.toLowerCase().includes(query))
      .sort((a, b) => b.totalSales - a.totalSales);
  }, [customerDailySummaries, perCustomerSearch]);

  // --- Calculate Overall 3D Numbers Summary ---
  const getOverallNumbersSummary = React.useCallback(() => {
    const summaryMap = {};

    entries.forEach(entry => {
      if (Array.isArray(entry.parsedEntries)) {
        entry.parsedEntries.forEach(parsedEntry => {
          const num = parsedEntry.number;
          const amount = parsedEntry.amount;
          summaryMap[num] = (summaryMap[num] || 0) + amount;
        });
      }
    });

    const summaryArray = Object.keys(summaryMap)
      .filter(num => summaryMap[num] > 0)
      .sort((a, b) => a.localeCompare(b))
      .map(num => `${num} = ${summaryMap[num]}`);

    const totalOverallAmount = Object.values(summaryMap).reduce((sum, amount) => sum + amount, 0);
    const uniqueNumbersCount = summaryArray.length;
    return { summaryArray, totalOverallAmount, uniqueNumbersCount, summary: summaryMap };
  }, [entries]);

  const { summaryArray, totalOverallAmount, uniqueNumbersCount } = getOverallNumbersSummary();

  // --- Calculate Daily 3D Profit/Loss Summary (Overall Daily Summary keeps Commission) ---
  const calculateDailySummary = React.useCallback(() => {
    const totalSales = entries.reduce((sum, entry) => sum + calculateTotalAmount(entry.parsedEntries), 0);
    let totalPayout = 0;
    let totalWinningBetAmount = 0;
    let totalToteBetAmount = 0;

    if (threeDResult && threeDResult.length === 3) {
      entries.forEach(entry => {
        const sc = score3DEntry(entry.parsedEntries, threeDResult);
        totalPayout += sc.totalPayout;
        totalWinningBetAmount += sc.directBetAmount;
        totalToteBetAmount += sc.toteBetAmount;
      });
    }

    const commission = totalSales * commissionRate;
    const profitLoss = totalSales - commission - totalPayout;
    return { totalSales, commission, totalPayout, totalWinningBetAmount, totalToteBetAmount, profitLoss };
  }, [entries, threeDResult, score3DEntry, calculateTotalAmount, commissionRate]);

  const dailySummary = calculateDailySummary();

  // --- 3D Entry Parser ---
  const parse3DEntryInput = (input) => {
    const parsed = [];
    const errors = [];
    const lines = input.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    let lastEqualsAmount = null;

    lines.forEach((line, idx) => {
      const cleanLine = line.replace(/\s+/g, '');
      let match;

      if ((match = cleanLine.match(/^(\d{3})=(\d+)(?:[Rr]|ပတ်လည်|ပတ်)(\d+)$/))) {
        const mainNum = match[1];
        const mainAmount = parseInt(match[2], 10);
        const revAmount = parseInt(match[3], 10);

        if (!isNaN(mainAmount) && mainAmount > 0 && !isNaN(revAmount) && revAmount > 0) {
          const allPerms = generate3DPermutations(mainNum);
          allPerms.forEach(num => {
            if (num === mainNum) {
              parsed.push({ number: num, amount: mainAmount });
            } else {
              parsed.push({ number: num, amount: revAmount });
            }
          });
          lastEqualsAmount = mainAmount;
        } else {
          errors.push({ originalLine: line, message: "3D ပမာဏ မှားယွင်းပါသည်။", lineNumber: idx + 1 });
        }
        return;
      }

      if ((match = cleanLine.match(/^(\d{3})=(\d+)$/))) {
        const num = match[1];
        const amount = parseInt(match[2], 10);
        if (!isNaN(amount) && amount > 0) {
          parsed.push({ number: num, amount });
          lastEqualsAmount = amount;
        } else {
          errors.push({ originalLine: line, message: "3D ပမာဏ မှားယွင်းပါသည်။", lineNumber: idx + 1 });
        }
        return;
      }

      if ((match = cleanLine.match(/^(\d{3})(?:[Rr]|ပတ်လည်|ပတ်)(\d+)$/))) {
        const digits = match[1];
        const amount = parseInt(match[2], 10);
        if (!isNaN(amount) && amount > 0) {
          const perms = generate3DPermutations(digits);
          perms.forEach(num => parsed.push({ number: num, amount }));
          lastEqualsAmount = null;
        } else {
          errors.push({ originalLine: line, message: "3D ပတ်လည် ပမာဏ မှားယွင်းပါသည်။", lineNumber: idx + 1 });
        }
        return;
      }

      if ((match = cleanLine.match(/^(\d{3,})ခွေ(\d+)$/))) {
        const digits = match[1];
        const amount = parseInt(match[2], 10);
        const kway3D = generate3DKwayPermutations(digits);
        if (!isNaN(amount) && amount > 0 && kway3D.length > 0) {
          kway3D.forEach(num => parsed.push({ number: num, amount }));
          lastEqualsAmount = null;
        } else {
          errors.push({ originalLine: line, message: "3D ခွေအတွက် ဂဏန်းအနည်းဆုံး ၃ လုံးနှင့် မှန်ကန်သော ပမာဏ လိုအပ်ပါသည်။", lineNumber: idx + 1 });
        }
        return;
      }

      if ((match = cleanLine.match(/^(\d{3}(?:[./#]\d{3})+)([=Rr]|ပတ်လည်|ပတ်)(\d+)$/))) {
        const nums = match[1].split(/[./#]/);
        const op = match[2];
        const amount = parseInt(match[3], 10);
        if (!isNaN(amount) && amount > 0) {
          nums.forEach(num => {
            if (op === '=') {
              parsed.push({ number: num, amount });
            } else {
              generate3DPermutations(num).forEach(permNum => parsed.push({ number: permNum, amount }));
            }
          });
          lastEqualsAmount = op === '=' ? amount : null;
        } else {
          errors.push({ originalLine: line, message: "3D ပမာဏ မှားယွင်းပါသည်။", lineNumber: idx + 1 });
        }
        return;
      }

      if (/^\d{3}$/.test(cleanLine) && lastEqualsAmount !== null) {
        parsed.push({ number: cleanLine, amount: lastEqualsAmount });
        return;
      }

      errors.push({
        originalLine: line,
        message: "3D ထိုးကြေးပုံစံ မမှန်ကန်ပါ။ (ဥပမာ- 328=500, 423R500, 060R500, 123=500R200)",
        lineNumber: idx + 1
      });
    });

    return { parsed, errors };
  };

  // --- Add a new 3D entry to Firestore ---
  const addEntry = async () => {
    if (!db || !dataIdentifier) {
      setErrorMessage("User ID မရှိသေးပါ။ ကျေးဇူးပြု၍ User ID ထည့်သွင်းပါ။");
      return;
    }
    setErrorMessage('');
    setErrorDetails([]);
    setShowErrorModal(false);

    if (!customerNameInput.trim()) {
      setErrorMessage("ထိုးသူအမည်ထည့်ရန် လိုအပ်ပါသည်။");
      return;
    }
    if (!inputEntry.trim()) {
      setErrorMessage("3D ထိုးကြေးထည့်ရန် လိုအပ်ပါသည်။");
      return;
    }

    const { parsed, errors } = parse3DEntryInput(inputEntry);

    if (errors.length > 0) {
      setErrorDetails(errors);
      setShowErrorModal(true);
      return;
    }

    if (parsed.length === 0) {
      setErrorMessage("ထည့်သွင်းထားသော စာကြောင်းများထဲမှ မှန်ကန်သော 3D ထိုးကြေးပုံစံကို ရှာမတွေ့ပါ။");
      return;
    }

    const newEntry = {
      date: currentDate,
      type: '3d',
      customerName: customerNameInput.trim(),
      originalInput: inputEntry.trim(),
      parsedEntries: parsed,
      createdAt: new Date(),
    };

    try {
      const appId = typeof window.__app_id !== 'undefined' ? window.__app_id : 'default-app-id';
      await window.firebase.addDoc(
        window.firebase.collection(db, `artifacts/${appId}/data_by_identifier/${dataIdentifier}/entries`),
        newEntry
      );

      playSuccessSound();
      setInputEntry('');
      setCustomerNameInput('');
      if (inputRef.current) inputRef.current.value = '';
      setErrorMessage("3D စာရင်းကို အောင်မြင်စွာ ထည့်သွင်းပြီးပါပြီ။");
      setTimeout(() => setErrorMessage(''), 3000);
    } catch (e) {
      console.error("Error adding 3D document: ", e);
      setErrorMessage("စာရင်းထည့်သွင်းရာတွင် အမှားအယွင်းရှိခဲ့ပါသည်။");
    }
  };

  // --- Update 3D result in Firestore ---
  const updateThreeDResult = async (value) => {
    if (!db || !dataIdentifier) {
      setErrorMessage("User ID မရှိသေးပါ။ ကျေးဇူးပြု၍ User ID ထည့်သွင်းပါ။");
      return;
    }

    const trimmedValue = value.trim();
    const appId = typeof window.__app_id !== 'undefined' ? window.__app_id : 'default-app-id';
    const dailyResultDocRef = window.firebase.doc(
      db,
      `artifacts/${appId}/data_by_identifier/${dataIdentifier}/dailyResults`,
      currentDate
    );

    try {
      await window.firebase.setDoc(
        dailyResultDocRef,
        {
          threeDResult: trimmedValue,
          updatedAt: new Date()
        },
        { merge: true }
      );
      setThreeDResult(trimmedValue);
    } catch (e) {
      console.error("Error updating 3D result: ", e);
      setErrorMessage("3D ရလဒ်သိမ်းဆည်းရာတွင် အမှားအယွင်းရှိခဲ့ပါသည်။");
    }
  };

  // --- Date & Delete/Edit Handlers ---
  const handleDateChange = (days) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + days);
    setCurrentDate(formatDate(newDate));
  };

  const handleManualDateChange = (e) => {
    setCurrentDate(e.target.value);
    setShowDatePicker(false);
  };

  const confirmDeleteEntry = (id) => {
    setEntryToDeleteId(id);
    setShowConfirmDeleteModal(true);
  };

  const executeDeleteEntry = async () => {
    if (!db || !dataIdentifier || !entryToDeleteId) {
      setErrorMessage("User ID မရှိသေးပါ။ ကျေးဇူးပြု၍ User ID ထည့်သွင်းပါ။ သို့မဟုတ် Database မရပါ။");
      return;
    }
    try {
      const appId = typeof window.__app_id !== 'undefined' ? window.__app_id : 'default-app-id';
      await window.firebase.deleteDoc(
        window.firebase.doc(db, `artifacts/${appId}/data_by_identifier/${dataIdentifier}/entries`, entryToDeleteId)
      );
      setErrorMessage("စာရင်းကို ဖျက်ပြီးပါပြီ။");
      setShowConfirmDeleteModal(false);
      setEntryToDeleteId(null);
      setTimeout(() => setErrorMessage(''), 3000);
    } catch (e) {
      console.error("Error deleting document: ", e);
      setErrorMessage("စာရင်းဖျက်ရာတွင် အမှားအယွင်းရှိခဲ့ပါသည်။");
    }
  };

  const handleEditEntry = (entry) => {
    setCustomerNameInput(entry.customerName);
    setInputEntry(entry.originalInput);
    setErrorMessage("စာရင်းကို ပြင်ဆင်ရန် အောက်ပါ 3D ထိုးကြေး Input တွင် ပြင်ဆင်ပြီး '+' ခလုပ်ကိုနှိပ်၍ ပြန်လည် ထည့်သွင်းပါ။");
    setShowCustomerEntries(false);
    setShowPerCustomerDailySummaryModal(false);
    setCurrentPage('entries');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // --- Customer Management Functions ---
  const handleAddOrUpdateCustomer = async () => {
    if (!db || !dataIdentifier) {
      setErrorMessage("User ID မရှိသေးပါ။ ကျေးဇူးပြု၍ User ID ထည့်သွင်းပါ။");
      return;
    }
    if (!newCustomerName.trim()) {
      setErrorMessage("ထိုးသူအမည် ထည့်သွင်းရန် လိုအပ်ပါသည်။");
      return;
    }

    const appId = typeof window.__app_id !== 'undefined' ? window.__app_id : 'default-app-id';
    const customersCollectionRef = window.firebase.collection(db, `artifacts/${appId}/data_by_identifier/${dataIdentifier}/customers`);

    try {
      if (editingCustomerId) {
        await window.firebase.updateDoc(window.firebase.doc(customersCollectionRef, editingCustomerId), {
          name: newCustomerName.trim()
        });
        setErrorMessage("ထိုးသူအမည် ပြင်ဆင်ပြီးပါပြီ။");
      } else {
        const q = window.firebase.query(customersCollectionRef, window.firebase.where("name", "==", newCustomerName.trim()));
        const querySnapshot = await window.firebase.getDocs(q);
        if (!querySnapshot.empty) {
          setErrorMessage("ဤထိုးသူအမည် ရှိပြီးသား ဖြစ်ပါသည်။");
          return;
        }
        await window.firebase.addDoc(customersCollectionRef, {
          name: newCustomerName.trim(),
          createdAt: new Date()
        });
        setErrorMessage("ထိုးသူအမည် အောင်မြင်စွာ ထည့်သွင်းပြီးပါပြီ။");
      }
      setNewCustomerName('');
      setEditingCustomerId(null);
      setTimeout(() => setErrorMessage(''), 3000);
    } catch (e) {
      console.error("Error managing customer:", e);
      setErrorMessage("ထိုးသူအမည် စီမံရာတွင် အမှားအယွင်းရှိခဲ့ပါသည်။");
    }
  };

  const startEditCustomer = (customer) => {
    setNewCustomerName(customer.name);
    setEditingCustomerId(customer.id);
  };

  const confirmDeleteCustomer = (id) => {
    setCustomerToDeleteId(id);
    setConfirmDeleteCustomerModal(true);
  };

  const executeDeleteCustomer = async () => {
    if (!db || !dataIdentifier || !customerToDeleteId) {
      setErrorMessage("User ID မရှိသေးပါ။ ကျေးဇူးပြု၍ User ID ထည့်သွင်းပါ။ သို့မဟုတ် Database မရပါ။");
      return;
    }

    const appId = typeof window.__app_id !== 'undefined' ? window.__app_id : 'default-app-id';
    const customersCollectionRef = window.firebase.collection(db, `artifacts/${appId}/data_by_identifier/${dataIdentifier}/customers`);

    try {
      await window.firebase.deleteDoc(window.firebase.doc(customersCollectionRef, customerToDeleteId));
      setErrorMessage("ထိုးသူအမည် ဖျက်ပြီးပါပြီ။");
      setConfirmDeleteCustomerModal(false);
      setCustomerToDeleteId(null);
      setTimeout(() => setErrorMessage(''), 3000);
    } catch (e) {
      console.error("Error deleting customer:", e);
      setErrorMessage("ထိုးသူအမည် ဖျက်ရာတွင် အမှားအယွင်းရှိခဲ့ပါသည်။");
    }
  };

  const handleSaveDataIdentifier = () => {
    if (!dataIdentifierInput.trim()) {
      setIdErrorMessage("မသိမ်းဆည်းမီ User ID သို့မဟုတ် Nickname ထည့်သွင်းပါ။");
      return;
    }
    setDataIdentifier(dataIdentifierInput.trim());
    setIdErrorMessage("");
    setErrorMessage("User ID ကို အောင်မြင်စွာ သိမ်းဆည်းပြီးပါပြီ။");
    setTimeout(() => setErrorMessage(''), 3000);
    setShowDataIdentifierModal(false);
  };

  const handleSaveSettings = () => {
    const newRate = parseFloat(commissionRateInput);
    const new3DRate = parseInt(payoutRate3DInput, 10);
    const newToteRate = parseInt(toteRate3DInput, 10);

    if (isNaN(newRate) || newRate < 0 || newRate > 100) {
      setErrorMessage("မှန်ကန်သော ကော်မရှင်ရာခိုင်နှုန်းကို ထည့်သွင်းပါ။ (0-100)");
      return;
    }
    if (isNaN(new3DRate) || new3DRate <= 0) {
      setErrorMessage("မှန်ကန်သော 3D လျော်ကြေးနှုန်း (၁၀၀ လျှင်) ကို ထည့်သွင်းပါ။");
      return;
    }
    if (isNaN(newToteRate) || newToteRate < 0) {
      setErrorMessage("မှန်ကန်သော တွဒ်လျော်ကြေးနှုန်း (၁၀၀ လျှင်) ကို ထည့်သွင်းပါ။");
      return;
    }

    setCommissionRate(newRate / 100);
    setPayoutRate3D(new3DRate);
    setToteRate3D(newToteRate);
    setErrorMessage("Settings များကို အောင်မြင်စွာ သိမ်းဆည်းပြီးပါပြီ။");
    setTimeout(() => setErrorMessage(''), 3000);
    setShowSettingsModal(false);
  };

  const copyToClipboard = (text) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      setShowCopyConfirmation(true);
      setTimeout(() => setShowCopyConfirmation(false), 2000);
    } catch (err) {
      console.error('ကူးယူရန် မအောင်မြင်ပါ- ', err);
      setErrorMessage('ကူးယူရန် မအောင်မြင်ပါ။');
    }
    document.body.removeChild(textArea);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 flex flex-col items-center justify-center font-inter text-gray-800 px-4">
        <div className="w-full max-w-md mb-8">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-purple-800 mb-2">3D ထိုးစာရင်း</h1>
            <p className="text-gray-600">ဒေတာများ ပြင်ဆင်နေပါသည်...</p>
          </div>
          <LoadingSpinner setIsLoading={setIsLoading} db={db} dataIdentifier={dataIdentifier} />
        </div>
      </div>
    );
  }

  const hasThreeDResult = threeDResult && threeDResult.length === 3;
  const activeToteNumbers = hasThreeDResult ? get3DToteNumbers(threeDResult) : [];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-inter text-gray-800 pb-20">
      {showCopyConfirmation && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white px-4 py-2 rounded-full shadow-lg z-50 text-sm">
          စာရင်းကို ကူးယူပြီးပါပြီ ✓
        </div>
      )}

      {/* --- Header Section --- */}
      <div className="p-4 bg-white shadow-md rounded-b-lg mb-4">
        <div className="flex justify-between items-center mb-3">
          {currentPage === 'entries' && (
            <button
              onClick={() => setCurrentPage('home')}
              className="p-2 bg-gray-200 text-gray-700 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-gray-300 transform active:scale-95 transition-transform"
              aria-label="Back to Home"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          {currentPage === 'home' && <div className="w-10"></div>}

          {/* Date Navigation on Home Page */}
          {currentPage === 'home' && (
            <>
              <button
                onClick={() => handleDateChange(-1)}
                className="p-2 bg-purple-600 text-white rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-purple-300 transform active:scale-95 transition-transform"
                aria-label="Previous Day"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowDatePicker(!showDatePicker)}
                  className="text-base font-semibold text-purple-800 py-1 px-3 rounded-md bg-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-200 transform active:scale-95 transition-transform"
                >
                  {new Date(currentDate).toLocaleDateString('my-MM', { weekday: 'short' })},{' '}
                  {new Date(currentDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  <CalendarDays size={16} className="inline-block ml-1" />
                </button>
                {showDatePicker && (
                  <input
                    type="date"
                    value={currentDate}
                    onChange={handleManualDateChange}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 p-2 border border-gray-300 rounded-md shadow-lg z-10"
                  />
                )}
              </div>
              <button
                onClick={() => handleDateChange(1)}
                className="p-2 bg-purple-600 text-white rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-purple-300 transform active:scale-95 transition-transform"
                aria-label="Next Day"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {/* 3D Result Input & Summary Button on Entries Page */}
          {currentPage === 'entries' && (
            <div className="flex-1 flex justify-end items-center space-x-2">
              <span className="text-sm font-bold text-purple-800 mr-1">
                Total = {threeDTotalSales.toLocaleString()}
              </span>
              <label htmlFor="threeDResultInput" className="text-sm font-medium text-purple-800">3D:</label>
              <input
                id="threeDResultInput"
                type="text"
                value={localThreeDResultInput}
                onChange={(e) => setLocalThreeDResultInput(e.target.value)}
                onBlur={(e) => updateThreeDResult(e.target.value)}
                className="w-20 p-1 border border-purple-300 rounded-md text-center text-sm font-bold focus:outline-none focus:ring-1 focus:ring-purple-500"
                placeholder="000"
                maxLength="3"
              />
              <button
                onClick={() => setShowOverallSummary(true)}
                className="p-2 bg-purple-600 text-white rounded-full shadow-lg flex items-center justify-center transform hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-purple-400 active:scale-95"
                title="စုစုပေါင်း 3D ဂဏန်းစာရင်း"
                aria-label="Overall 3D Numbers Summary"
              >
                <BarChart3 size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Action Buttons for Home Page */}
        {currentPage === 'home' && (
          <div className="text-center my-3 flex justify-center space-x-2 flex-wrap">
            <button
              onClick={() => setShowDailySummaryModal(true)}
              className="inline-flex items-center justify-center px-4 py-2 bg-indigo-500 text-white text-sm font-medium rounded-full shadow-md hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 transform active:scale-95 transition-transform mb-2"
            >
              <BarChart3 size={18} className="mr-2" /> ရက်ချုပ်
            </button>
            <button
              onClick={() => setShowPerCustomerDailySummaryModal(true)}
              className="inline-flex items-center justify-center px-4 py-2 bg-teal-500 text-white text-sm font-medium rounded-full shadow-md hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-300 transform active:scale-95 transition-transform mb-2"
            >
              <User size={18} className="mr-2" /> တစ်ဦးချင်း ရက်ချုပ်
            </button>
            <button
              onClick={() => setShowManageCustomersModal(true)}
              className="inline-flex items-center justify-center px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-full shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-300 transform active:scale-95 transition-transform mb-2"
            >
              <Users size={18} className="mr-2" /> ထိုးသူများ စီမံရန်
            </button>
            <button
              onClick={() => setShowSettingsModal(true)}
              className="inline-flex items-center justify-center px-4 py-2 bg-gray-500 text-white text-sm font-medium rounded-full shadow-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-300 transform active:scale-95 transition-transform mb-2"
            >
              <Settings size={18} className="mr-2" /> Setting
            </button>
          </div>
        )}

        {currentPage === 'home' && dataIdentifier && (
          <p className="text-xs text-gray-500 text-center mt-2">
            လက်ရှိ ID: <span className="font-bold text-gray-700">{dataIdentifier}</span> • ကော်မရှင်: <span className="font-bold text-purple-700">{commissionRate * 100}%</span> • တွဒ်: <span className="font-bold text-amber-700">100={toteRate3D.toLocaleString()}</span>
          </p>
        )}

        {/* 3D Card on Home Page */}
        {currentPage === 'home' && (
          <div className="flex flex-col items-center space-y-3 mt-4">
            <div
              className="flex flex-col w-11/12 mx-auto px-4 py-3 bg-white rounded-lg shadow-sm border-2 border-purple-200 cursor-pointer hover:border-purple-400"
              onClick={() => setCurrentPage('entries')}
            >
              <div className="flex items-center w-full">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full bg-purple-100 text-purple-800 text-base font-bold mr-3">
                  {threeDResult || '???'}
                </div>
                <span className="flex-1 text-base font-semibold text-purple-900">3D ထီ</span>
                <span className="text-lg font-bold text-purple-900">
                  {threeDTotalSales.toLocaleString()}
                  {hasThreeDResult && (
                    threeDTotalWinningBetAmountHome > 0
                      ? <span className="ml-2 text-green-600 text-sm">P-{threeDTotalWinningBetAmountHome.toLocaleString()}</span>
                      : <span className="ml-2 text-red-600 text-sm">P-No</span>
                  )}
                  {hasThreeDResult && threeDTotalToteBetAmountHome > 0 && (
                    <span className="ml-2 text-amber-600 text-sm">တွဒ်-{threeDTotalToteBetAmountHome.toLocaleString()}</span>
                  )}
                </span>
              </div>
              {hasThreeDResult && (
                <p className="text-[11px] text-amber-800 bg-amber-50 rounded px-2 py-1 mt-2 break-words">
                  တွဒ် ({toteRate3D.toLocaleString()}/100): {activeToteNumbers.join(', ')}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* --- Main Content Area (3D Entries Page) --- */}
      {currentPage === 'entries' && (
        <div className="flex-1 px-4 pt-2 overflow-y-auto" style={{ paddingBottom: `${fixedInputAreaHeight + 20}px` }}>
          <div className="mb-3 overflow-x-auto whitespace-nowrap hide-scrollbar">
            {customers.map(c => (
              <button
                key={c.id}
                onClick={() => setCustomerNameInput(c.name)}
                className="px-4 py-2 mr-2 bg-purple-100 text-purple-800 text-sm rounded-full shadow-sm"
              >
                {c.name}
              </button>
            ))}
          </div>

          {hasThreeDResult && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-3 text-xs text-amber-900">
              <strong>တွဒ်ဂဏန်းများ ({threeDResult} • 100={toteRate3D.toLocaleString()}):</strong> {activeToteNumbers.join(', ')}
            </div>
          )}

          {Object.entries(customerDailySummaries).map(([name, data]) => (
            <div key={name} className="bg-white p-4 rounded-lg shadow-md mb-3 relative">
              <h3 className="text-base font-bold text-indigo-700 mb-1">{name}</h3>
              <button
                onClick={() => {
                  setSelectedCustomerForDetail(name);
                  setShowCustomerEntries(true);
                }}
                className="w-full text-left"
              >
                <div className="text-base font-semibold text-teal-700">
                  {new Date(currentDate).toLocaleDateString('en-US', { day: 'numeric' })}-{getMyanmarDayName(currentDate)}/3D-{data.totalSales.toLocaleString()}
                </div>
                {hasThreeDResult && (
                  <div className="mt-1 space-y-0.5 text-sm">
                    <p className={data.winningBetAmount > 0 ? 'text-green-600 font-bold' : 'text-red-600'}>
                      {data.winningBetAmount > 0
                        ? `(${threeDResult})P-${data.winningBetAmount.toLocaleString()}💥💯💯`
                        : `(${threeDResult})P-No💥💥💥`}
                    </p>
                    {data.toteBetAmount > 0 && (
                      <p className="text-amber-600 font-bold">
                        တွဒ်-{data.toteBetAmount.toLocaleString()} (လျော်-{((data.toteBetAmount / 100) * toteRate3D).toLocaleString()})🎯
                      </p>
                    )}
                  </div>
                )}
              </button>
              <button
                onClick={() => {
                  const dayNum = new Date(currentDate).toLocaleDateString('en-US', { day: 'numeric' });
                  const dayName = getMyanmarDayName(currentDate);
                  const firstLine = `${dayNum}-${dayName}/3D-${data.totalSales.toLocaleString()}`;
                  let secondLine = '';
                  if (hasThreeDResult) {
                    const directPart = data.winningBetAmount > 0
                      ? `(${threeDResult})P-${data.winningBetAmount.toLocaleString()}💥💯💯`
                      : `(${threeDResult})P-No💥💥💥`;
                    const totePart = data.toteBetAmount > 0
                      ? `\nတွဒ်-${data.toteBetAmount.toLocaleString()}=${((data.toteBetAmount / 100) * toteRate3D).toLocaleString()}`
                      : '';
                    secondLine = directPart + totePart;
                  }
                  copyToClipboard(`${firstLine}\n\n${secondLine}`.trim());
                }}
                className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full"
              >
                <Copy size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* --- Fixed Bottom Input Area (3D Only) --- */}
      {currentPage === 'entries' && (
        <div ref={fixedInputAreaRef} className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-top rounded-t-xl z-30">
          {errorMessage && <p className="text-red-600 text-sm mb-2 text-center">{errorMessage}</p>}
          <div className="mb-2 w-full">
            <input
              type="text"
              className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 shadow-sm w-full placeholder-gray-400"
              placeholder="ထိုးသူအမည် ထည့်ပါ"
              value={customerNameInput}
              onChange={(e) => setCustomerNameInput(e.target.value)}
              aria-label="Customer Name"
            />
          </div>
          <div className="flex items-end space-x-2 w-full">
            <textarea
              ref={inputRef}
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 resize-none h-24 shadow-sm placeholder-gray-400"
              placeholder={"423R500\n328=500\n060R500\n123=500R200"}
              value={inputEntry}
              onChange={(e) => setInputEntry(e.target.value)}
              aria-label="3D Entry Text"
            ></textarea>
            <button
              onClick={addEntry}
              className="p-4 bg-gradient-to-br from-purple-600 to-indigo-700 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2"
              aria-label="Add 3D Entry"
            >
              <Plus size={28} />
            </button>
          </div>
          <div className="h-4"></div>
        </div>
      )}

      {/* --- FAB for User ID on Home Page --- */}
      {currentPage === 'home' && (
        <button
          onClick={() => setShowDataIdentifierModal(true)}
          className="fixed bottom-4 right-4 p-4 bg-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 active:scale-90 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-400 z-40"
          title="User ID သတ်မှတ်ရန်"
          aria-label="Set User ID"
        >
          <User size={28} />
        </button>
      )}

      {/* Per-Customer Daily 3D Summary Modal (တစ်ဦးချင်း ရက်ချုပ် - No Commission, No စာရင်းကြည့်ရန်) */}
      {showPerCustomerDailySummaryModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-40">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] flex flex-col relative">
            <div className="flex justify-between items-center p-4 border-b bg-teal-50">
              <div>
                <h2 className="text-lg font-bold text-teal-800">တစ်ဦးချင်း 3D ရက်ချုပ်</h2>
                <p className="text-xs text-teal-700">
                  {currentDate} ({getMyanmarDayName(currentDate)}) • {perCustomerDailyList.length} ဦး
                </p>
              </div>
              <button onClick={() => setShowPerCustomerDailySummaryModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto">
              <div className="flex items-center gap-2 mb-3">
                <input
                  type="date"
                  value={currentDate}
                  onChange={handleManualDateChange}
                  className="p-2 border border-gray-300 rounded-md text-xs font-semibold bg-white"
                />
                <input
                  type="text"
                  value={perCustomerSearch}
                  onChange={(e) => setPerCustomerSearch(e.target.value)}
                  placeholder="ထိုးသူအမည် ရှာရန်..."
                  className="flex-1 p-2 border border-gray-300 rounded-md text-xs bg-white"
                />
              </div>

              {perCustomerDailyList.length > 0 ? (
                <div className="space-y-3">
                  {perCustomerDailyList.map((customerData) => (
                    <div key={customerData.customerName} className="bg-gray-50 p-3 rounded-md shadow-sm border border-gray-200 relative">
                      <button
                        onClick={() => {
                          const dayNum = new Date(currentDate).toLocaleDateString('en-US', { day: 'numeric' });
                          const dayName = getMyanmarDayName(currentDate);
                          const salesLine = `${dayNum}-${dayName}/3D-${customerData.totalSales.toLocaleString()}`;
                          const winningLine = hasThreeDResult
                            ? (customerData.winningBetAmount > 0
                                ? `(${threeDResult})P-${customerData.winningBetAmount.toLocaleString()} (လျော် ${customerData.directPayout.toLocaleString()})`
                                : `(${threeDResult})P-No`)
                            : '';
                          const toteLine = customerData.toteBetAmount > 0
                            ? `တွဒ်-${customerData.toteBetAmount.toLocaleString()} (လျော် ${customerData.totePayout.toLocaleString()})`
                            : '';
                          const profitLossLabel = customerData.netProfitLoss >= 0 ? 'အမြတ်' : 'အရှုံး';
                          const profitLossLine = `${profitLossLabel}=${Math.abs(customerData.netProfitLoss).toLocaleString()}`;
                          const text = [customerData.customerName, salesLine, winningLine, toteLine, profitLossLine]
                            .filter(Boolean)
                            .join('\n');
                          copyToClipboard(text);
                        }}
                        className="absolute top-2.5 right-2.5 p-1.5 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300"
                        title="ကူးယူရန်"
                      >
                        <Copy size={14} />
                      </button>

                      <h3 className="text-md font-bold text-indigo-800 mb-1.5 pr-8">{customerData.customerName}</h3>
                      <div className="space-y-0.5 text-sm">
                        <p className="text-gray-700">ထိုးကြေး = {customerData.totalSales.toLocaleString()} ကျပ်</p>
                        <p className="text-gray-600 text-xs">
                          လျော်ငွေ = {customerData.totalPayout.toLocaleString()} ကျပ်
                        </p>
                        {hasThreeDResult && (
                          <p className="text-xs">
                            <span className={customerData.winningBetAmount > 0 ? 'text-green-600 font-bold' : 'text-red-600'}>
                              {customerData.winningBetAmount > 0
                                ? `(${threeDResult})P-${customerData.winningBetAmount.toLocaleString()}`
                                : `(${threeDResult})P-No`}
                            </span>
                            {customerData.toteBetAmount > 0 && (
                              <span className="ml-2 text-amber-700 font-semibold">
                                • တွဒ်-{customerData.toteBetAmount.toLocaleString()}
                              </span>
                            )}
                          </p>
                        )}
                        <p className={`font-bold ${customerData.netProfitLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {customerData.netProfitLoss >= 0 ? 'အမြတ်' : 'အရှုံး'} = {Math.abs(customerData.netProfitLoss).toLocaleString()} ကျပ်
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500 mt-4 text-sm">ဤရက်အတွက် တစ်ဦးချင်း 3D စာရင်းမရှိသေးပါ။</p>
              )}
            </div>

            {perCustomerDailyList.length > 0 && (
              <div className="p-3 border-t flex justify-between items-center bg-gray-50">
                <span className="text-xs font-bold text-gray-700">
                  စုစုပေါင်း: {dailySummary.totalSales.toLocaleString()} ကျပ်
                </span>
                <button
                  onClick={() => {
                    const summaryText = perCustomerDailyList
                      .map(c => `${c.customerName}: ထိုး=${c.totalSales.toLocaleString()}, လျော်=${c.totalPayout.toLocaleString()}, ${c.netProfitLoss >= 0 ? 'မြတ်' : 'ရှုံး'}=${Math.abs(c.netProfitLoss).toLocaleString()}`)
                      .join('\n');
                    copyToClipboard(`တစ်ဦးချင်း 3D ရက်ချုပ် (${currentDate})\n${summaryText}`);
                  }}
                  className="inline-flex items-center px-3 py-1.5 bg-teal-600 text-white rounded-lg text-xs font-semibold hover:bg-teal-700"
                >
                  <Copy size={14} className="mr-1.5" /> အားလုံး Copy
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* User Data Identifier Modal */}
      {showDataIdentifierModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-sm flex flex-col">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-lg font-bold text-blue-700">User ID သို့မဟုတ် Nickname</h2>
              <button onClick={() => setShowDataIdentifierModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <div className="p-4">
              <p className="text-sm text-gray-700 font-semibold mb-3">
                ဒေတာများ လုံခြုံစွာ သိမ်းဆည်းနိုင်ရန် သင်၏ User ID သို့မဟုတ် Nickname ကို ရိုက်ထည့်ပါ။
              </p>
              {idErrorMessage && <p className="text-red-600 text-sm mb-2 text-center">{idErrorMessage}</p>}
              <div className="flex flex-col space-y-3">
                <input
                  type="text"
                  value={dataIdentifierInput}
                  onChange={(e) => {
                    setDataIdentifierInput(e.target.value);
                    setIdErrorMessage('');
                  }}
                  placeholder="User ID/Nickname ကို ရိုက်ထည့်ပါ"
                  className="p-2 border border-blue-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400 text-sm"
                />
                <button
                  onClick={handleSaveDataIdentifier}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 text-sm"
                >
                  သိမ်းဆည်းမည်
                </button>
              </div>
              {dataIdentifier && (
                <p className="text-xs text-gray-500 text-center mt-3 p-2 bg-gray-50 rounded-md border border-gray-200">
                  လက်ရှိ ID: <span className="font-bold text-gray-700">{dataIdentifier}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-sm flex flex-col">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-lg font-bold text-gray-700">Settings</h2>
              <button onClick={() => setShowSettingsModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <p className="text-sm text-gray-700 font-semibold mb-2">ကော်မရှင်ရာခိုင်နှုန်း (%)</p>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={commissionRateInput}
                    onChange={(e) => setCommissionRateInput(e.target.value)}
                    placeholder="25"
                    min="0"
                    max="100"
                    className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-400 text-sm"
                  />
                  <span className="text-lg text-gray-700">%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">လက်ရှိ ကော်မရှင်နှုန်း: {commissionRate * 100}%</p>
              </div>

              <div>
                <p className="text-sm text-purple-800 font-semibold mb-2">3D လျော်ကြေးနှုန်း (၁၀၀ ကျပ်လျှင်)</p>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={payoutRate3DInput}
                    onChange={(e) => setPayoutRate3DInput(e.target.value)}
                    placeholder="50000"
                    min="100"
                    step="100"
                    className="flex-1 p-2 border border-purple-300 rounded-md focus:outline-none focus:ring-1 focus:ring-purple-400 text-sm"
                  />
                  <span className="text-sm text-gray-700">ကျပ်</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">လက်ရှိ 3D နှုန်း: 100 = {payoutRate3D.toLocaleString()} ကျပ်</p>
              </div>

              <div>
                <p className="text-sm text-amber-800 font-semibold mb-2">3D တွဒ် လျော်ကြေးနှုန်း (၁၀၀ ကျပ်လျှင်)</p>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={toteRate3DInput}
                    onChange={(e) => setToteRate3DInput(e.target.value)}
                    placeholder="1000"
                    min="0"
                    step="100"
                    className="flex-1 p-2 border border-amber-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-400 text-sm"
                  />
                  <span className="text-sm text-gray-700">ကျပ်</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">လက်ရှိ တွဒ်နှုန်း: 100 = {toteRate3D.toLocaleString()} ကျပ်</p>
              </div>

              <button
                onClick={handleSaveSettings}
                className="mt-2 px-4 py-2 bg-purple-600 text-white rounded-lg shadow-md hover:bg-purple-700 text-sm w-full"
              >
                သိမ်းဆည်းမည်
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Customer Entries Detail Modal */}
      {showCustomerEntries && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-40">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-lg font-bold text-gray-800">
                {selectedCustomerForDetail} ၏ 3D စာရင်းများ
              </h2>
              <button onClick={() => setShowCustomerEntries(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <div className="p-4 overflow-y-auto flex-1">
              {(customerDailySummaries[selectedCustomerForDetail]?.entries || []).map((entry, index) => (
                <div key={entry.id} className="bg-gray-50 p-3 rounded-md mb-2 shadow-sm relative">
                  <p className="text-sm text-gray-700 font-medium break-words pr-8 whitespace-pre-line">
                    <span className="font-bold text-purple-600 mr-2">{index + 1}.</span> {entry.originalInput}
                  </p>
                  <button
                    onClick={() => copyToClipboard(entry.originalInput)}
                    className="absolute top-2 right-2 p-1.5 bg-gray-200 text-gray-600 rounded-full hover:bg-gray-300"
                    title="ဤစာရင်းကို ကူးယူပါ"
                  >
                    <Copy size={16} />
                  </button>
                  <p className="text-xs text-gray-500 mt-2">
                    Total = {calculateTotalAmount(entry.parsedEntries).toLocaleString()}
                  </p>
                  <div className="flex justify-end space-x-2 mt-2">
                    <button onClick={() => handleEditEntry(entry)} className="p-1 rounded-full text-blue-500 hover:bg-blue-100">
                      <Edit size={18} />
                    </button>
                    <button onClick={() => confirmDeleteEntry(entry.id)} className="p-1 rounded-full text-red-500 hover:bg-red-100">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t text-right">
              <span className="text-base font-bold text-gray-800">
                Total= {(customerDailySummaries[selectedCustomerForDetail]?.totalSales || 0).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Overall 3D Numbers Summary Modal */}
      {showOverallSummary && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-40">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-sm max-h-[90vh] flex flex-col relative">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-lg font-bold text-purple-700">
                3D ဂဏန်းစာရင်း ({uniqueNumbersCount})ကွက်
              </h2>
              <button onClick={() => setShowOverallSummary(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <div className="p-4 overflow-y-auto flex-1">
              {summaryArray.length === 0 ? (
                <p className="text-center text-gray-500 text-sm">3D စာရင်းမရှိသေးပါ။</p>
              ) : (
                summaryArray.map((item, index) => (
                  <p key={index} className="text-base text-gray-700 mb-1">{item}</p>
                ))
              )}
            </div>
            <div className="p-4 border-t flex justify-between items-center">
              <span className="text-lg font-bold text-purple-700">Total = {totalOverallAmount.toLocaleString()}</span>
              <button
                onClick={() => {
                  const textToCopy = summaryArray.join('\n') + `\nTotal = ${totalOverallAmount.toLocaleString()}`;
                  copyToClipboard(textToCopy);
                }}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700"
              >
                <Copy size={20} className="mr-2" /> Copy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Daily 3D Summary Modal */}
      {showDailySummaryModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-40">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-sm">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-lg font-bold text-purple-700">3D အမြတ်အရှုံး စာရင်း ({currentDate})</h2>
              <button onClick={() => setShowDailySummaryModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={24} />
              </button>
            </div>
            <div className="p-4">
              <p className="text-xs text-gray-500 text-center mb-3">3D စုစုပေါင်း (ကော်မရှင် {commissionRate * 100}% • တွဒ် 100={toteRate3D.toLocaleString()})</p>
              <div className="grid grid-cols-2 gap-2 text-base">
                <span className="font-medium text-gray-600">ရောင်းရငွေ</span>
                <span className="text-right text-gray-800">{dailySummary.totalSales.toLocaleString()} ကျပ်</span>

                <span className="font-medium text-gray-600">ကော်မရှင် ({commissionRate * 100}%)</span>
                <span className="text-right text-gray-800">{dailySummary.commission.toLocaleString()} ကျပ်</span>

                <span className="font-medium text-gray-600">ပေါက်</span>
                <span className="text-right text-gray-800">{dailySummary.totalWinningBetAmount.toLocaleString()} ကျပ်</span>

                <span className="font-medium text-amber-700">တွဒ်ထိုးကြေး</span>
                <span className="text-right text-amber-800 font-semibold">{dailySummary.totalToteBetAmount.toLocaleString()} ကျပ်</span>

                <span className="font-medium text-gray-600">လျော်ငွေ</span>
                <span className="text-right text-gray-800">{dailySummary.totalPayout.toLocaleString()} ကျပ်</span>

                <div className="border-t pt-4 mt-4 col-span-2">
                  <div className={`flex justify-between items-center text-lg font-bold ${dailySummary.profitLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    <span>{dailySummary.profitLoss >= 0 ? 'အမြတ်' : 'အရှုံး'}</span>
                    <span>{Math.abs(dailySummary.profitLoss).toLocaleString()} ကျပ်</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 border-t flex justify-end bg-gray-50 rounded-b-lg">
              <button
                onClick={() => {
                  const profitLossLabel = dailySummary.profitLoss >= 0 ? 'အမြတ်' : 'အရှုံး';
                  const resultLine = hasThreeDResult
                    ? `3D ပေါက်ဂဏန်း = ${threeDResult} (တွဒ်: ${activeToteNumbers.join(', ')})`
                    : '3D ပေါက်ဂဏန်း = မထွက်သေးပါ';
                  const textToCopy = [
                    `3D ရက်ချုပ် (${currentDate} - ${getMyanmarDayName(currentDate)})`,
                    resultLine,
                    `ရောင်းရငွေ = ${dailySummary.totalSales.toLocaleString()} ကျပ်`,
                    `ကော်မရှင် (${commissionRate * 100}%) = ${dailySummary.commission.toLocaleString()} ကျပ်`,
                    `ပေါက် = ${dailySummary.totalWinningBetAmount.toLocaleString()} ကျပ်`,
                    `တွဒ်ထိုးကြေး = ${dailySummary.totalToteBetAmount.toLocaleString()} ကျပ်`,
                    `လျော်ငွေ = ${dailySummary.totalPayout.toLocaleString()} ကျပ်`,
                    `${profitLossLabel} = ${Math.abs(dailySummary.profitLoss).toLocaleString()} ကျပ်`
                  ].join('\n');
                  copyToClipboard(textToCopy);
                }}
                className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg shadow-md hover:bg-purple-700 text-sm font-semibold"
              >
                <Copy size={16} className="mr-2" /> Copy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manage Customers Modal */}
      {showManageCustomersModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-40">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-lg font-bold text-green-700">ထိုးသူများ စီမံရန်</h2>
              <button
                onClick={() => {
                  setShowManageCustomersModal(false);
                  setNewCustomerName('');
                  setEditingCustomerId(null);
                  setErrorMessage('');
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-4">
              {errorMessage && <p className="text-red-600 text-sm mb-2 text-center">{errorMessage}</p>}
              <div className="flex space-x-2 mb-4">
                <input
                  type="text"
                  value={newCustomerName}
                  onChange={(e) => setNewCustomerName(e.target.value)}
                  placeholder="ထိုးသူအမည် ထည့်/ပြင်ဆင်ပါ"
                  className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-green-400"
                />
                <button
                  onClick={handleAddOrUpdateCustomer}
                  className="px-4 py-2 bg-green-600 text-white rounded-md shadow-md hover:bg-green-700"
                >
                  {editingCustomerId ? 'ပြင်ဆင်မည်' : 'ထည့်မည်'}
                </button>
              </div>
              <h3 className="text-md font-bold text-gray-700 mb-2">လက်ရှိ ထိုးသူများ:</h3>
              <div className="max-h-60 overflow-y-auto hide-scrollbar border border-gray-200 rounded-md p-2">
                {customers.length === 0 ? (
                  <p className="text-center text-gray-500 text-sm">ထိုးသူမရှိသေးပါ။</p>
                ) : (
                  customers.map(customer => (
                    <div key={customer.id} className="flex justify-between items-center bg-gray-50 p-2 rounded-md mb-2 shadow-sm">
                      <span className="text-gray-700 font-medium">{customer.name}</span>
                      <div className="flex space-x-2">
                        <button onClick={() => startEditCustomer(customer)} className="p-1 rounded-full text-blue-500 hover:bg-blue-100">
                          <Edit size={16} />
                        </button>
                        <button onClick={() => confirmDeleteCustomer(customer.id)} className="p-1 rounded-full text-red-500 hover:bg-red-100">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error Details Modal */}
      {showErrorModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-4 border-b bg-red-100">
              <h2 className="text-lg font-bold text-red-700">3D ထိုးကြေးပုံစံ မှားယွင်းမှု</h2>
              <button onClick={() => setShowErrorModal(false)} className="text-red-500 hover:text-red-700">
                <X size={24} />
              </button>
            </div>
            <div className="p-4 overflow-y-auto flex-1">
              {errorDetails.map((err, index) => (
                <div key={index} className="bg-red-50 p-3 rounded-md mb-2 border border-red-200">
                  <p className="font-medium text-red-800">"{err.originalLine}"</p>
                  <p className="text-xs text-red-600 mt-1">- {err.message}</p>
                </div>
              ))}
            </div>
            <div className="p-4 border-t text-right">
              <button
                onClick={() => setShowErrorModal(false)}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg shadow-md hover:bg-purple-700"
              >
                Ok
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Entry Delete Confirmation Modal */}
      {showConfirmDeleteModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-xs">
            <div className="flex justify-between items-center p-4 border-b bg-yellow-100">
              <h2 className="text-lg font-bold text-yellow-700">အတည်ပြုရန်</h2>
              <button onClick={() => setShowConfirmDeleteModal(false)} className="text-yellow-500 hover:text-yellow-700">
                <X size={24} />
              </button>
            </div>
            <div className="p-4 text-center">
              <p className="text-sm text-gray-700 mb-4">ဤ 3D စာရင်းကို ဖျက်ရန် သေချာပါလား။</p>
              <div className="flex justify-around space-x-4">
                <button
                  onClick={() => setShowConfirmDeleteModal(false)}
                  className="px-6 py-2 bg-gray-300 text-gray-800 rounded-lg shadow-md hover:bg-gray-400"
                >
                  cancel
                </button>
                <button
                  onClick={executeDeleteEntry}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Customer Delete Confirmation Modal */}
      {confirmDeleteCustomerModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-xs">
            <div className="flex justify-between items-center p-4 border-b bg-yellow-100">
              <h2 className="text-lg font-bold text-yellow-700">အတည်ပြုရန်</h2>
              <button onClick={() => setConfirmDeleteCustomerModal(false)} className="text-yellow-500 hover:text-yellow-700">
                <X size={24} />
              </button>
            </div>
            <div className="p-4 text-center">
              <p className="text-sm text-gray-700 mb-4">ဤထိုးသူအမည်ကို ဖျက်ရန် သေချာပါလား။</p>
              <div className="flex justify-around space-x-4">
                <button
                  onClick={() => setConfirmDeleteCustomerModal(false)}
                  className="px-6 py-2 bg-gray-300 text-gray-800 rounded-lg shadow-md hover:bg-gray-400"
                >
                  cancel
                </button>
                <button
                  onClick={executeDeleteCustomer}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Render the App
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
