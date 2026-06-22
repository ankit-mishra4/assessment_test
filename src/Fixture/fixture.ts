import { test as base, expect } from "@playwright/test";
import { LoginAction } from "../Action/loginAction";
import { RegistrationAction } from "../Action/registrationAction";
import RegistrationData from "../Testdata/registration.json";
import { OpenAccountAction } from "../Action/openAccountAction";
import { TransferFundsAction } from "../Action/transferfundsAction";
import { BillPayAction } from "../Action/billAction";
import { ProfileUpdateAction } from "../Action/profileUpdateAction";

type AppActions = {
    login: LoginAction;
    register: RegistrationAction;
    openAccount: OpenAccountAction;
    transferFunds: TransferFundsAction;
    billPay: BillPayAction;
    profileUpdate: ProfileUpdateAction;  
};

type Fixtures = {
    gotoBaseUrl: void;
    appAction: AppActions;
};

export const test = base.extend<Fixtures>({
    gotoBaseUrl: [
        async ({ page }, use) => {
            await page.goto(RegistrationData.baseUrl);
            await expect(page).toHaveURL(RegistrationData.baseUrl);
            await use();
        },
        { auto: false },
    ],

    appAction: async ({ page }, use) => {

        const appAction: AppActions = {
            login: new LoginAction(page),
            register: new RegistrationAction(page),
            openAccount: new OpenAccountAction(page),
            transferFunds: new TransferFundsAction(page),
            billPay: new BillPayAction(page),
            profileUpdate: new ProfileUpdateAction(page),
        };
        await use(appAction);
    },
});

export { expect } from "@playwright/test";