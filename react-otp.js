
/* React-powered customer OTP verification.
   Fixed OTP: 0515
   OTP is not displayed on the screen.
*/

(function () {

  const h = React.createElement;

  const rootNode = document.getElementById("otpReactRoot");

  const root = ReactDOM.createRoot(rootNode);

  window.renderCustomerOtp = function ({
    email,
    onVerified,
    onCancel
  }) {

    function OtpStep() {

      const [code, setCode] = React.useState("");

      const [message, setMessage] = React.useState(
        "Please enter your 4-digit OTP."
      );

      const [busy, setBusy] = React.useState(false);

      function verify(e) {

        e.preventDefault();

        const entered = code.trim();

        if (!/^\d{4}$/.test(entered)) {

          setMessage("Please enter the 4-digit OTP.");

          return;
        }

        if (entered === "0515") {

          setBusy(true);

          setMessage("OTP verified. Logging you in...");

          onVerified();

        } else {

          setMessage("Incorrect OTP. Please try again.");

          setBusy(false);

        }
      }

      return h(
        "section",
        { className: "otp-card" },

        h(
          "h2",
          null,
          "Verify your email"
        ),

        h(
          "p",
          { className: "sub" },
          "Customer login verification for " + email
        ),

        h(
          "form",
          { onSubmit: verify },

          h(
            "label",
            { className: "field" },

            h(
              "span",
              null,
              "4-digit OTP"
            ),

            h("input", {

              type: "text",

              value: code,

              onChange: e =>
                setCode(
                  e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 4)
                ),

              inputMode: "numeric",

              autoComplete: "one-time-code",

              maxLength: 4,

              placeholder: "Enter OTP",

              required: true,

              disabled: busy

            })

          ),

          h(
            "p",
            {
              className: "otp-message",
              role: "status"
            },
            message
          ),

          h(
            "button",
            {
              className: "btn block",
              type: "submit",
              disabled: busy
            },

            busy
              ? "Logging in..."
              : "Verify OTP & log in"

          ),

          h(
            "button",
            {
              className: "otp-cancel",
              type: "button",
              onClick: onCancel,
              disabled: busy
            },

            "Back to login"
          )

        )

      );
    }

    root.render(h(OtpStep));

  };

  window.clearCustomerOtp = function () {

    root.render(null);

  };

})();
