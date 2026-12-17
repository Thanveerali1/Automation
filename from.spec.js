const {test, expect} = require('@playwright/test');

test("Practice Form Automation", async({page}) => {
        await page.goto("https://demoqa.com/automation-practice-form");

        console.log("form page opened");

        await page.locator("#firstName").fill('Tom');
        await page.locator("#lastName").fill('Smith');
        console.log("name entered");

        await page.locator('label[for="gender-radio-1"]').click();
        console.log('Radio button selected');

        await page.locator("#userNumber").fill("1234567891");
        console.log("Ph.no entered");

        await page.locator("#dateOfBirthInput").click();
        await page.locator(".react-datepicker__month-select").selectOption('10');
        await page.locator(".react-datepicker__year-select").selectOption('2005');
        await page.locator(".react-datepicker__day--011:not(.react-datepicker__day--outside-month)").click();
        console.log("DOB entered");

        await page.locator("#submit").click({force: true});
        console.log("Submit button clicked");

        await expect(page.locator('#example-modal-sizes-title-lg'))
            .toHaveText('Thanks for submitting the form');
        console.log("Success Message Verified");

        await expect(page.locator('.modal-body')).toContainText('11 November,2005');
        console.log("DOB verified");

        console.log("Form Automation completed Succesfully!");
});
