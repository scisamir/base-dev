// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Script} from "forge-std/Script.sol";
import {StateManager} from "../src/StateManager.sol";

contract StateManagerScript is Script {

    StateManager public state;

    function run() external {
        vm.startBroadcast();

        state = new StateManager();

        vm.stopBroadcast();
    }
}