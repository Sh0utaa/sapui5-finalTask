sap.ui.define([
    "project1/controller/BaseController",
    "project1/utils/Helper",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], (BaseController, Helper, MessageBox, MessageToast) => {
    "use strict";

    return BaseController.extend("project1.controller.Main", {
        onInit() {
            this.getRouter().getRoute("auctionCreate").attachMatched(this.onRouteMatched, this);
        },

        onRouteMatched() {
            const oModel = this.getModel("odata");
            // const oContext = oModel.createEntry("/VehicleListings");
            const oContext = oModel.createEntry("/VehicleListings", {
                properties: {
                    VIN: "WBA3A5C51CF256789",          
                    Make: "BMW",
                    Model: "320d",
                    Year: 2018,
                    Mileage: 145000,
                    Color: "Black",
                    FuelType: "Diesel",
                    Transmission: "Automatic",
                    EngineCapacity: "2.00",            
                    PrimaryDamage: "Front end",
                    SecondaryDamage: "Scratches",
                    RunsAndDrives: true,
                    StartingPrice: "4500.00",          
                    AuctionStart: new Date(Date.UTC(2026, 11, 10)),
                    AuctionEnd: new Date(Date.UTC(2026, 11, 20)),
                    Location: "Wroclaw",
                    Status: "Active"
                },
                success: (oCreated) => {
                    MessageToast.show(this.getText("auctionConfirmation", [this.getText("created")]));

                    this.getRouter().navTo("auction", {
                        vehicleID: oCreated.ListingID
                    }, true);
                },
                error: (oError) => {
                    MessageBox.error(this.getText("auctionEditError"));
                    console.error(oError);
                }
            });
            

            this.getView().setBindingContext(oContext, "odata");
        },

        onNavBack() {
            this.navBack();
        },

        async onSave() {
            const oModel = this.getModel("odata");
            const oContext = this.getView().getBindingContext("odata");

            if(!Helper.validateAuctionData(oContext.getObject(), this, "--create")) return;

            oModel.submitChanges();
        }
    });
});