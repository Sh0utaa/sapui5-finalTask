sap.ui.define([], () => {
    "use strict";

    return {
        formatVehicleInfo(iMileage, sFuelType, sTransmission, dDate) {
            // do formatting

            console.log(`${iMileage} + ${sFuelType} + ${sTransmission} + ${dDate}`);

            return "500km 13Dec";
        }
    };
});