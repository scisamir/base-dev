// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

contract StateManager {

    // =========================
    // CORE STATE (datum in Cardano)
    // =========================

    address public admin;

    address public main_validator_hash;
    address public mint_validator_hash;

    uint256 public current_market_id;

    uint256 public old_price;
    uint256 public new_price;

    address public winner;
    uint256 public winner_odds;

    address public house_address;

    uint256 public platform_fee;
    address public platform_address;

    uint256 public minimum_trade_amount;

    // lists simplified (EVM limitation vs Cardano lists)
    address[] public authorized_price_signers;
    address[] public authorized_batchers;
    address[] public authorized_automators;

    uint256 public batching_fee;

    // =========================
    // CONSTRUCTOR
    // =========================

    constructor() {
        admin = msg.sender;
    }

    // =========================
    // ACCESS CONTROL
    // =========================

    modifier onlyAdmin() {
        require(msg.sender == admin, "not admin");
        _;
    }

    // =========================
    // ORACLE UPDATE (MAIN LOGIC)
    // =========================

    function updateMarket(
        uint256 _marketId,
        uint256 _oldPrice,
        uint256 _newPrice,
        address _winner,
        uint256 _winnerOdds
    ) public onlyAdmin {

        current_market_id = _marketId;
        old_price = _oldPrice;
        new_price = _newPrice;
        winner = _winner;
        winner_odds = _winnerOdds;
    }

    // =========================
    // OPTIONAL SETTERS (CONFIG)
    // =========================

    function setCoreHashes(address _mainHash, address _mintHash) public onlyAdmin {
        main_validator_hash = _mainHash;
        mint_validator_hash = _mintHash;
    }

    function setAddresses(address _house, address _platform) public onlyAdmin {
        house_address = _house;
        platform_address = _platform;
    }

    function setFees(uint256 _platformFee, uint256 _batchingFee) public onlyAdmin {
        platform_fee = _platformFee;
        batching_fee = _batchingFee;
    }

    function setMinimumTrade(uint256 _minTrade) public onlyAdmin {
        minimum_trade_amount = _minTrade;
    }

    function setAuthorizedLists(
        address[] memory _priceSigners,
        address[] memory _batchers,
        address[] memory _automators
    ) public onlyAdmin {
        authorized_price_signers = _priceSigners;
        authorized_batchers = _batchers;
        authorized_automators = _automators;
    }

    function transferAdmin(address newAdmin) public onlyAdmin {
        admin = newAdmin;
    }
}