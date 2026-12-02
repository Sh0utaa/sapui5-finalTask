sap.ui.define([
    "project1/controller/BaseController",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (BaseController, MessageBox, MessageToast) => {
    "use strict";

    return BaseController.extend("project1.controller.Main", {

        onInit() {
        },

        onPress() {
        },

        onConfirmationMessageBoxPress () {
            MessageBox.confirm("Are you sure you want to delete selected records?", {
                emphasizedAction: MessageBox.Action.OK,
                icon: MessageBox.Icon.WARNING,
                onClose: (sAction) => {
                    if (sAction === MessageBox.Action.OK) {
                        this.onDelete();
                    }
                }
            });
        },

        onDelete() {
            const oModel = this.getModel("odata");
            const oList = this.byId("odata-list");
            const aContexts = oList.getSelectedContexts();

            if(aContexts.length === 0) {
                MessageBox.error(this.getText("productsDeleteNoSelection"));
                return;
            }

            aContexts.forEach((oContext) => oContext.delete());

            oModel.submitChanges({ 
                success: () => {
                    MessageToast.show(this.getText("auctionDeletionSuccess"));
                    oList.removeSelections(true);
                },
                error: (oError) => {
                    MessageBox.error(this.getText("auctionDeletetionError"));
                    console.error(oError);
                }
            });
        }
    });
});