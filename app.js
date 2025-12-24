// [cite: 135, 137]
const contractAddress = "0xcdC55d6B34eE2bd094136B97E82A04f0C47C4681";
const abi = [ {
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_batchId",
				"type": "uint256"
			},
			{
				"internalType": "int256",
				"name": "_temperature",
				"type": "int256"
			},
			{
				"internalType": "int256",
				"name": "_humidity",
				"type": "int256"
			},
			{
				"internalType": "string",
				"name": "_location",
				"type": "string"
			}
		],
		"name": "addSensorData",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "batchId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "productName",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "producer",
				"type": "address"
			}
		],
		"name": "BatchCreated",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_batchId",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "_productName",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "_quantity",
				"type": "uint256"
			}
		],
		"name": "createBatch",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "batchId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "passed",
				"type": "bool"
			}
		],
		"name": "InspectionCompleted",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_batchId",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "_passedInspection",
				"type": "bool"
			}
		],
		"name": "markAsArrived",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "batchId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "distributor",
				"type": "address"
			}
		],
		"name": "registerDistributor",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "producer",
				"type": "address"
			}
		],
		"name": "registerProducer",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "retailer",
				"type": "address"
			}
		],
		"name": "registerRetailer",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "transporter",
				"type": "address"
			}
		],
		"name": "registerTransporter",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "batchId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "int256",
				"name": "temperature",
				"type": "int256"
			},
			{
				"indexed": false,
				"internalType": "int256",
				"name": "humidity",
				"type": "int256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "location",
				"type": "string"
			}
		],
		"name": "SensorDataAdded",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_batchId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "_newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "admin",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "batches",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "batchId",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "productName",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "quantity",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "currentOwner",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "passedInspection",
				"type": "bool"
			},
			{
				"internalType": "bool",
				"name": "exists",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "distributors",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_batchId",
				"type": "uint256"
			}
		],
		"name": "getBatchHistory",
		"outputs": [
			{
				"internalType": "string",
				"name": "productName",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "quantity",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "currentOwner",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "passedInspection",
				"type": "bool"
			},
			{
				"components": [
					{
						"internalType": "int256",
						"name": "temperature",
						"type": "int256"
					},
					{
						"internalType": "int256",
						"name": "humidity",
						"type": "int256"
					},
					{
						"internalType": "string",
						"name": "location",
						"type": "string"
					},
					{
						"internalType": "uint256",
						"name": "timestamp",
						"type": "uint256"
					}
				],
				"internalType": "struct FreshChain.SensorLog[]",
				"name": "history",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "producers",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "retailers",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "transporters",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
 ];

let contract;
let signer;

// Wallet Connection [cite: 121, 122]
async function connectWallet() {
    if (typeof window.ethereum !== 'undefined') {
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        signer = provider.getSigner();
        contract = new ethers.Contract(contractAddress, abi, signer);
        const address = await signer.getAddress();
        document.getElementById('connectBtn').innerText = "Connected: " + address.substring(0,6) + "...";
        alert("Wallet Connected!");
    } else {
        alert("Please install MetaMask!");
    }
}

// UI Menu Switching [cite: 83-85]
function switchMenu() {
    const selectedRole = document.getElementById('roleSelect').value;
    const menus = document.querySelectorAll('.role-menu');
    menus.forEach(menu => menu.classList.add('hidden'));
    
    if (selectedRole !== 'none') {
        const targetMenu = document.getElementById(selectedRole + 'Menu');
        if (targetMenu) targetMenu.classList.remove('hidden');
    }
}

// ADMIN: Register Actors [cite: 30-36, 124]
async function registerActor(role) {
    const addr = document.getElementById('actorAddress').value;
    if (!addr) return alert("Enter address!");
    try {
        let tx;
        if (role === 'Producer') tx = await contract.registerProducer(addr);
        if (role === 'Transporter') tx = await contract.registerTransporter(addr);
        if (role === 'Distributor') tx = await contract.registerDistributor(addr);
        if (role === 'Retailer') tx = await contract.registerRetailer(addr);
        await tx.wait();
        alert(role + " registered successfully!");
    } catch (err) {
        alert("Error: " + err.reason);
    }
}

// PRODUCER: Create Batch [cite: 38-43, 125]
async function createBatch() {
    const id = document.getElementById('batchId').value;
    const name = document.getElementById('prodName').value;
    const qty = document.getElementById('qty').value;
    try {
        const tx = await contract.createBatch(id, name, qty);
        await tx.wait();
        alert("Batch Created!");
        generateQR(id);
    } catch (err) {
        alert("Error: Only registered Producers can do this.");
    }
}

// TRANSPORTER: Sensor Data [cite: 45-51, 129]
async function addSensorData() {
    const id = document.getElementById('tBatchId').value;
    const t = document.getElementById('temp').value;
    const h = document.getElementById('hum').value;
    const loc = document.getElementById('loc').value;
    try {
        const tx = await contract.addSensorData(id, t, h, loc);
        await tx.wait();
        alert("Sensor Data Logged!");
    } catch (err) {
        alert("Error: Check ranges (Temp -10/40, Hum 0/40) or permissions.");
    }
}

// RETAILER: Mark Arrival [cite: 60-63, 130]
async function markArrival() {
    const id = document.getElementById('rBatchId').value;
    const ok = document.getElementById('passed').checked;
    try {
        const tx = await contract.markAsArrived(id, ok);
        await tx.wait();
        alert("Arrival Confirmed!");
    } catch (err) {
        alert("Error: " + err.reason);
    }
}

// CUSTOMER: View History [cite: 65-68, 131, 132]
async function getHistory() {
    const id = document.getElementById('trackId').value;
    try {
        const data = await contract.getBatchHistory(id);
        const resultDiv = document.getElementById('historyResult');
        resultDiv.classList.remove('hidden');
        
        let logsHtml = data[4].map(log => `
            <div class="border-b py-2 text-sm">
                📍 ${log.location} | 🌡️ ${log.temperature}°C | 💧 ${log.humidity}% <br>
                <span class="text-xs text-gray-400">${new Date(log.timestamp * 1000).toLocaleString()}</span>
            </div>
        `).join('');

        resultDiv.innerHTML = `
            <p><strong>Product:</strong> ${data[0]}</p>
            <p><strong>Quantity:</strong> ${data[1].toString()}</p>
            <p><strong>Current Owner:</strong> ${data[2]}</p>
            <p><strong>Inspection:</strong> ${data[3] ? '✅ PASSED' : '❌ FAILED'}</p>
            <div class="mt-4"><strong>Logs:</strong> ${logsHtml}</div>
        `;
        generateQR(id);
    } catch (err) {
        alert("Batch not found!");
    }
}

function generateQR(id) {
    const qrDiv = document.getElementById('qrcode');
    const qrArea = document.getElementById('qr-area');
    qrArea.innerHTML = "";
    qrDiv.classList.remove('hidden');
    // For local testing, we use a dummy URL. In production, use your GitHub Pages link[cite: 132].
    new QRCode(qrArea, "https://your-github-link.io/history.html?id=" + id);
}