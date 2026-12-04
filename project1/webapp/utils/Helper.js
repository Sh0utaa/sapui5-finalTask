sap.ui.define([
    "sap/m/MessageBox"
], (MessageBox) => {
    "use strict";

    return {
        confirm(fnOnConfirm, sMessage) {
            MessageBox.confirm(sMessage, {
                emphasizedAction: MessageBox.Action.OK,
                icon: MessageBox.Icon.WARNING,
                onClose: (sAction) => {
                    if (sAction === MessageBox.Action.OK) {
                        fnOnConfirm();
                    }
                }
            });
        },

        validateAuctionData(oData, oController, sSuffix) {
            const iMin = 2;
            const iMax = 50;

            const iMinYear = 1900;
            const iMaxYear = new Date().getFullYear();

            const oInputIDs = {
                Make: "inputMake",
                Model: "inputModel",
                Year: "inputYear",
                Mileage: "inputMileage",
                Color: "inputColor",
                EngineCapacity: "inputEngineCapacity",
                PrimaryDamage: "inputPrimaryDamage",
                SecondaryDamage: "inputSecondaryDamage",
                StartingPrice: "inputStartingPrice",
                AuctionStart: "pickerAuctionStart",
                AuctionEnd: "pickerAuctionEnd",
                Location: "inputLocation"
            };

            if (sSuffix === "--create") {
                oInputIDs.VIN = "inputVin";
            }

            const aOptionalKeys = ["SecondaryDamage"];

            const aKeys = Object.keys(oInputIDs);

            let bIsValid = true;
            for(let i = 0; i < aKeys.length; i++) {
                const sProductKey = aKeys[i];
                const oInput = oController.byId(oInputIDs[sProductKey] + sSuffix);

                if(aOptionalKeys.includes(sProductKey)) {
                    oInput.setValueState("None");
                    continue;
                }

                if(!(sProductKey in oData) || oData[sProductKey] === "") {
                    oInput.setValueState("Error");
                    oInput.setValueStateText(oController.getText("emptyVehicleValueStateText"));

                    bIsValid = false;
                } else {
                    oInput.setValueState("None");
                }
            }

            if(!bIsValid) {
                MessageBox.error(oController.getText("emptyVehicleValues"));
                return false;
            }

            if (sSuffix === "--create") {
                const sVin = (oData.VIN || "").trim();

                if (sVin.length !== 17) {
                    MessageBox.error(oController.getText("invalidVin"));
                    return false;
                }
            }

            const sMake = (oData.Make || "").trim();
            if(sMake.length < iMin || sMake.length > iMax) {
                MessageBox.error(oController.getText("lengthValidation", [oController.getText("make"), iMin, iMax]));
                return false;
            }

            const sModel = (oData.Model || "").trim();
            if(sModel.length < iMin || sModel.length > iMax) {
                MessageBox.error(oController.getText("lengthValidation", [oController.getText("model"), iMin, iMax]));
                return false;
            }

            const iYear = oData.Year;
            if(iYear == null || isNaN(iYear)) {
                MessageBox.error(oController.getText("validValueError", [oController.getText("year")]));
                return false;
            } else if(iYear < iMinYear) {
                MessageBox.error(oController.getText("oldVehicleYearError", [iMinYear]));
                return false;
            } else if(iYear > iMaxYear) {
                MessageBox.error(oController.getText("futureVehicleYearError"));
                return false;
            }

            const iMileage = oData.Mileage;
            if(iMileage == null || isNaN(iMileage)) {
                MessageBox.error(oController.getText("validValueError", [oController.getText("mileage")]));
                return false;
            } else if(iMileage < 0) {
                MessageBox.error(oController.getText("negativeValueError", [oController.getText("mileage")]));
                return false;
            }

            const sColor = (oData.Color || "").trim();
            if(sColor.length < iMin || sColor.length > iMax) {
                MessageBox.error(oController.getText("lengthValidation", [oController.getText("color"), iMin, iMax]));
                return false;
            }

            const sPrimaryDamage = (oData.PrimaryDamage || "").trim();
            if(sPrimaryDamage.length < iMin || sPrimaryDamage.length > iMax) {
                MessageBox.error(oController.getText("lengthValidation", [oController.getText("primaryDamage"), iMin, iMax]));
                return false;
            }

            const sSecondaryDamage = (oData.SecondaryDamage || "").trim();
            if(sSecondaryDamage !== "" && (sSecondaryDamage.length < iMin || sSecondaryDamage.length > iMax)) {
                MessageBox.error(oController.getText("lengthValidation", [oController.getText("secondaryDamage"), iMin, iMax]));
                return false;
            }

            const dEngineCapacity = oData.EngineCapacity;
            if(dEngineCapacity == null || isNaN(dEngineCapacity)) {
                MessageBox.error(oController.getText("validValueError", [oController.getText("engineCapacity")]));
                return false;
            } else if(dEngineCapacity < 0) {
                MessageBox.error(oController.getText("negativeValueError", [oController.getText("engineCapacity")]));
                return false;
            }

            const fStartingPrice = oData.StartingPrice;
            if(fStartingPrice == null || isNaN(fStartingPrice)) {
                MessageBox.error(oController.getText("validValueError", [oController.getText("startingPrice")]));
                return false;
            } else if(fStartingPrice < 0) {
                MessageBox.error(oController.getText("negativeValueError", [oController.getText("startingPrice")]));
                return false;
            }

            const oAuctionStartDP = oController.byId("pickerAuctionStart" + sSuffix);
            const dAuctionStart = new Date(oData.AuctionStart);
            if(!oAuctionStartDP.isValidValue() || isNaN(dAuctionStart.getTime())) {
                MessageBox.error(oController.getText("validateDate", [oController.getText("auctionStart")]));
                return false;
            }

            const oAuctionEndDP = oController.byId("pickerAuctionEnd" + sSuffix);
            const dAuctionEnd = new Date(oData.AuctionEnd);
            if(!oAuctionEndDP.isValidValue() || isNaN(dAuctionEnd.getTime())) {
                MessageBox.error(oController.getText("validateDate", [oController.getText("auctionEnd")]));
                return false;
            }

            if(dAuctionEnd <= dAuctionStart) {
                MessageBox.error(oController.getText("auctionDateOrderError"));
                return false;
            }

            const sLocation = (oData.Location || "").trim();
            if(sLocation.length < iMin || sLocation.length > iMax) {
                MessageBox.error(oController.getText("lengthValidation", [oController.getText("location"), iMin, iMax]));
                return false;
            }

            return true;
        }
    };
});