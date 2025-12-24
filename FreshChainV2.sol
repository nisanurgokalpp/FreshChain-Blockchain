// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract FreshChainV2 {
    address public admin;

    struct SensorLog {
        int temperature;
        int humidity;
        string location;
        uint256 timestamp;
    }

    struct Batch {
        uint256 batchId;
        string productName;
        uint256 quantity;
        address currentOwner;
        string imageHash;
        bool passedInspection;
        bool exists;
        SensorLog[] sensorHistory;
    }

    mapping(address => bool) public producers;
    mapping(address => bool) public transporters;
    mapping(uint256 => Batch) public batches;

    event BatchCreated(uint256 batchId, string productName, address producer);
    event SensorDataAdded(uint256 batchId, int temperature, int humidity, string location);
    event EmergencyAlert(uint256 batchId, string message);

    constructor() {
        admin = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == admin, "Only Admin");
        _;
    }

    modifier onlyProducer() {
        require(producers[msg.sender], "Only Producer");
        _;
    }

    modifier onlyTransporter() {
        require(transporters[msg.sender], "Only Transporter");
        _;
    }

    function registerProducer(address _producer) external onlyOwner {
        producers[_producer] = true;
    }

    function registerTransporter(address _transporter) external onlyOwner {
        transporters[_transporter] = true;
    }

    function createBatch(uint256 _batchId, string memory _productName, uint256 _quantity, string memory _imageHash) external onlyProducer {
        require(!batches[_batchId].exists, "ID exists");
        
        Batch storage newBatch = batches[_batchId];
        newBatch.batchId = _batchId;
        newBatch.productName = _productName;
        newBatch.quantity = _quantity;
        newBatch.imageHash = _imageHash;
        newBatch.currentOwner = msg.sender;
        newBatch.passedInspection = true;
        newBatch.exists = true;

        emit BatchCreated(_batchId, _productName, msg.sender);
    }

    function addSensorData(uint256 _batchId, int _temperature, int _humidity, string memory _location) external onlyTransporter {
        require(batches[_batchId].exists, "Not found");
        
        if(_temperature > 25) {
            batches[_batchId].passedInspection = false;
            emit EmergencyAlert(_batchId, "Critical Temperature Reached");
        }

        batches[_batchId].sensorHistory.push(SensorLog({
            temperature: _temperature,
            humidity: _humidity,
            location: _location,
            timestamp: block.timestamp
        }));

        emit SensorDataAdded(_batchId, _temperature, _humidity, _location);
    }

    function getBatchHistory(uint256 _batchId) public view returns (
        string memory productName,
        uint256 quantity,
        string memory imageHash,
        bool passedInspection,
        SensorLog[] memory history
    ) {
        require(batches[_batchId].exists, "Not found");
        Batch storage b = batches[_batchId];
        return (b.productName, b.quantity, b.imageHash, b.passedInspection, b.sensorHistory);
    }
}