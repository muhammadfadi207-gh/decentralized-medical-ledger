// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MedicalLedger {
    struct Record {
        address patient;
        string ipfsCID;
        uint256 timestamp;
    }

    mapping(address => Record[]) private patientRecords;

    event RecordAppended(address indexed patient, string ipfsCID, uint256 timestamp);

    function appendRecord(address _patient, string calldata _cid) external {
        Record memory newRecord = Record({
            patient: _patient,
            ipfsCID: _cid,
            timestamp: block.timestamp
        });

        patientRecords[_patient].push(newRecord);
        emit RecordAppended(_patient, _cid, block.timestamp);
    }

    function getRecordCount(address _patient) external view returns (uint256) {
        return patientRecords[_patient].length;
    }

    function getRecord(address _patient, uint256 _index) external view returns (address, string memory, uint256) {
        require(_index < patientRecords[_patient].length, "Index out of bounds");
        Record memory rec = patientRecords[_patient][_index];
        return (rec.patient, rec.ipfsCID, rec.timestamp);
    }
}