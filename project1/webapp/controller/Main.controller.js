sap.ui.define([
    "project1/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (BaseController, JSONModel, MessageBox, MessageToast) => {
    "use strict";

    return BaseController.extend("project1.controller.Main", {

        onInit() {
            const oModel = new JSONModel();

            oModel.setData({
                hasSelected: false
            });

            this.getView().setModel(oModel, "view");
        },

        onPress(oEvent) {
            const oItem = oEvent.getSource();
            const oRouter = this.getOwnerComponent().getRouter();
            const oContext = oItem.getBindingContext("odata");

            oRouter.navTo("auction", {
                vehicleID: oContext.getProperty("ListingID")
            });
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

        onSelectionChange() {
            const bHasSelected = this.byId("odata-list").getSelectedItems().length > 0;
            this.getModel("view").setProperty("/hasSelected", bHasSelected);
        },

        onDelete() {
            const oModel = this.getModel("odata");
            const oList = this.byId("odata-list");
            const aContexts = oList.getSelectedContexts();

            if(aContexts.length === 0) {
                MessageBox.error(this.getText("auctionDeletionNoSelection"));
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