sap.ui.define([
    "project1/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (BaseController, JSONModel, Filter, FilterOperator) => {
    "use strict";

    return BaseController.extend("project1.controller.Main", {

        onInit() {
            const oModel = new JSONModel();

            oModel.setData({
                query: "",
                selectedFuel: "",
                hasSelected: false
            });

            this.getView().setModel(oModel, "view");

            this.byId("odata-smartTable");

            // reset layout
            this.getRouter().getRoute("home").attachMatched(() => {
                this.getModel("appView").setProperty("/layout", "OneColumn");
            });
        },

        
        onSearch() {
            this._applyFilter();
        },

        onFuelTypeChange() {
            this._applyFilter();
        },

        _applyFilter() {
            const oViewModel = this.getModel("view");
            const aFilters = [];

            const sQuery = oViewModel.getProperty("/query").trim();
            if (sQuery) {
                aFilters.push(new Filter("MakeModel", FilterOperator.Contains, sQuery));
            }

            const sFuelKey = oViewModel.getProperty("/selectedFuel");
            if (sFuelKey) {
                aFilters.push(new Filter("FuelType", FilterOperator.EQ, sFuelKey));
            }

            this.byId("odata-smartTable").getTable().getBinding("items").filter(aFilters);
        },

        onPress(oEvent) {
            const oItem = oEvent.getParameter("listItem");
            const oContext = oItem.getBindingContext();

            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");
            this.getRouter().navTo("auction", {
                vehicleID: oContext.getProperty("ListingID")
            });
        },

        onCreate() {
            this.getModel("appView").setProperty("/layout", "TwoColumnsMidExpanded");
            this.getRouter().navTo("auctionCreate");
        }
    });
});