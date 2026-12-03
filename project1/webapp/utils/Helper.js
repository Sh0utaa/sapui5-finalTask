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

            const oInputIDs = {
                Year: "inputYear",
                Mileage: "inputMileage",
                Color: "inputColor",
                EngineCapacity: "inputEngineCapacity",
                PrimaryDamage: "inputPrimaryDamage",
                SecondaryDamage: "inputSecondaryDamage"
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

            return true;
        }
    };
});