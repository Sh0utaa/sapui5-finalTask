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
        }
    };
});