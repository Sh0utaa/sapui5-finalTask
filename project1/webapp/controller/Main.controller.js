sap.ui.define([
    "project1/controller/BaseController",
    "project1/utils/Helper",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (BaseController, Helper, JSONModel, Filter, FilterOperator, MessageBox, MessageToast) => {
    "use strict";

    return BaseController.extend("project1.controller.Main", {

        onInit() {
            const oModel = new JSONModel();

            oModel.setData({
                hasSelected: false
            });

            this.getView().setModel(oModel, "view");

            // reset layout
            this.getRouter().getRoute("home").attachMatched(() => {
                this.getModel("appView").setProperty("/layout", "OneColumn");
            });
        },

        onSearch(oEvent) {
            const sQuery = oEvent.getSource().getValue().trim();
            const oBinding = this.byId("odata-list").getBinding("items");

            const aSearchFields = [new Filter({
                filters: [
                    new Filter("Make", FilterOperator.Contains, sQuery),
                    new Filter("Model", FilterOperator.Contains, sQuery)
                ],
                end: false
            })];

            const aFilters = sQuery ? aSearchFields : []; 
            
            oBinding.filter(aFilters);
        },

        onPress(oEvent) {
            const oItem = oEvent.getSource();
            const oContext = oItem.getBindingContext("odata");

            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");
            this.getRouter().navTo("auction", {
                vehicleID: oContext.getProperty("ListingID")
            });
        },

        onCreate() {
            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");
            this.getRouter().navTo("auctionCreate");
        },

        onConfirmationMessageBoxPress () {
            Helper.confirm(() => this.onDelete(), this.getText("deletionConfirmationMultiple"));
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