sap.ui.define([], () => {
    "use strict";

    return {
        formatTitle(sMode, sNewAuctionText, sMakeModel, sYear) {
            if (sMode === "create") {
                return sNewAuctionText;
            }

            return `${sMakeModel ?? ""} (${sYear ?? ""})`;
        },


        formatWithUnit(vValue, sUnit) {
            if (vValue === undefined || vValue === null || vValue === "") {
                return "";
            }

            return `${vValue} ${sUnit}`;
        }
    };
});