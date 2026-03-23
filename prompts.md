# test plan
Act as a Test Manager and generate a test plan in a .md file inside the Test_Management -> Test Plan folder for a Food Ordering System with modules: Login, Menu Browsing, Cart Management, and Checkout. The requirement md feature files are in the Requirements folder for reference.
Include:
• Test objectives
• Scope of testing
• Test strategy
• Test environment
• Entry and exit criteria
• Risks and mitigation


# test case
Act as a Tester and generate detailed test cases for all the features in the requirement folder, create one md file per test case. The test cases should be created inside the Test_Management -> Test_Cases folder. A new sub folder with module name should be created for the generated test cases.


# test case coverage
can you give me the coverage metric for rhe requirements based on the test cases generated?


# automation script
Generate a Playwright UI automation script in TypeScript for the following test case.
Scenario: TC_CART_001_Add_Items_To_Cart.md
Requirements:
- Use Playwright Test framework
- Use locator assertions wherever possible
- Add assertions to validate results
- Follow Page Object Model structure - Generate the code inside the AutomayedTests folder


# Demo Page
Basit bir demo Food Ordering uygulaması oluşturup → Testler onun üzerinde çalıştırırmısın? 


## run the automation
cd AutomatedTests
npm install
npx playwright install
npm test #all test
npx playwright test --grep "TC_CART_001_06" --headed


# defect reporting
While testing TC_CHECKOUT_008_Payment_Failure.md scenario the payment failed but order confirmation number was generated and cart showed empty. Convert the above tester notes into a structured defect report in a md file in Defects folder.
Include:
• Title
• Steps to reproduce
• Expected result
• Actual result
• Severity
• Priority


# Quality Insights
Analyze the following defect data and provide quality insights.
Defects List:
Module | Defect Description | Severity
Cart | Cart total incorrect when quantity updated | High
Checkout | Coupon code not applied | High
Checkout | Payment failure still creates order | Critical
Payment | Payment gateway timeout not handled | High
Menu | Item details not loading | Medium
Include:
-Defect prone modules
- Severity distribution
- Possible root causes
- Areas requiring additional testing
- Recommendations to reduce defect leakage

# test execution report
Generate a detailed Test Execution Report md file based on the following
test execution data.
Input Data:
Test Plan: Food Ordering System
Modules Tested:
Login
Menu Browsing
Cart Management
Checkout

Execution Summary:
Total Test Cases: 40
Passed: 32
Failed: 5
Blocked: 3

Failed Scenarios:
• Coupon code not applied correctly
• Payment failure still generates order ID
• Cart total incorrect when quantity updated

Include:
• Test execution summary
• Pass/Fail statistics
• Module-wise results
• Key defects identified
• Testing observations
• Recommendations for next cycle