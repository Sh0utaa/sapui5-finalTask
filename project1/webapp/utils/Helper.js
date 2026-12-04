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

        validateVehicleData(oData, oController) {
            const iMin = 5;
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

            const aKeys = Object.keys(oInputIDs);

            let bIsValid = true;
            for(let i = 0; i < aKeys.length; i++) {
                const sProductKey = aKeys[i];
                const oInput = oController.byId(oInputIDs[sProductKey]);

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
            if(sColor.length < iMin || sColor > iMax) {
                MessageBox.error(oController.getText("lengthValidation", [oController.getText("color"), iMin, iMax]));
                return false; 
            }

            const sPrimaryDamage = (oData.PrimaryDamage || "").trim();
            if(sPrimaryDamage.length < iMin || sPrimaryDamage > iMax) {
                MessageBox.error(oController.getText("lengthValidation", [oController.getText("primaryDamage"), iMin, iMax]));
                return false; 
            }

            const sSecondaryDamage = (oData.SecondaryDamage || "").trim();
            if(sSecondaryDamage.length < iMin || sSecondaryDamage > iMax) {
                MessageBox.error(oController.getText("lengthValidation", [oController.getText("secondaryDamage"), iMin, iMax]));
                return false; 
            }

            const dEngineCapacity = oData.EngineCapacity;
            if(dEngineCapacity == null || isNaN(dEngineCapacity)) {
                MessageBox.error(oController.getText("validValueError", [oController.getText("engineCapacity")]));
                return false;
            } else if(dEngineCapacity < 0) {
                MessageBox.error(oController.getText("negativeValueError", [oController.getText("engineCapacity")]));
                return;
            }

            return true;
        }
    };
});