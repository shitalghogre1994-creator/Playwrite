import {Given, When, Then} from "@cucumber/cucumber";
import TestContext from "../../main/state/TestContext";
import {NblySessionFactory} from "../../main/factory/NblySessionFactory";

Given("User logs in to CaN application with {string} role", async function (this: TestContext, role: string) {
    // Create session only if it doesn't exist
    if (!this.getNblySession()) {
        console.log(`🔧 Creating new NblySession for CaN login`);
        let nblySession = new NblySessionFactory().createSession();
        this.setNblySession(nblySession);
    } else {
        console.log(`♻️ Reusing existing NblySession for CaN login`);
    }
    
    await this.getNblySession().getLoginService(this).loginCaN(role);
});

Then ("User logs out of CaN application",async function(this:TestContext){
    await this.getNblySession().getLoginService(this).logoutCaN();
});

When("User logs in to {string} system",async function (this: TestContext, pos: string) {
    // Create session only if it doesn't exist
    if (!this.getNblySession()) {
        console.log(`🔧 Creating new NblySession for ${pos} login`);
        let nblySession = new NblySessionFactory().createSession();
        this.setNblySession(nblySession);
    } else {
        console.log(`♻️ Reusing existing NblySession for ${pos} login`);
    }
    
    await this.getNblySession().getLoginService(this).loginPoS(pos);
});