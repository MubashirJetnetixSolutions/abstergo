'use client';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Download } from 'lucide-react';
import { ModernSelect, PriorityChips } from './ModernFormControls';
export default function InquiryForm({ business = false, support = false, selectedService }) {
  const [ready, setReady] = useState(null),
    [service, setService] = useState(''),
    [timing, setTiming] = useState(''),
    [attempted, setAttempted] = useState(false);
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setService(
      (p.get('service') || p.get('challenge') || p.get('interest') || '')
        .replace(/^loomic-/, 'Loomic ')
        .replace(/-/g, ' '),
    );
  }, []);
  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setReady(null);
    }
  }, [selectedService]);
  const submit = (e) => {
    e.preventDefault();
    setAttempted(true);
    if (!service || (!support && !timing)) {
      e.currentTarget
        .querySelector('[data-field="' + (!service ? 'service' : 'timing') + '"]')
        ?.focus();
      return;
    }
    setReady({
      requestType: business ? 'Business consultation' : support ? 'Support' : 'Technology advice',
      ...Object.fromEntries(new FormData(e.currentTarget)),
    });
  };
  return (
    <section className="ab-section ab-inquiry" id="inquiry">
      <div data-reveal>
        <span className="ab-eyebrow">
          {business
            ? 'YOUR BUSINESS BRIEF'
            : support
              ? 'LET’S HELP YOU MOVE FORWARD'
              : 'START A CONSULTATION'}
        </span>
        <h2>{support ? 'What can we help you with?' : 'Tell us what you want to achieve.'}</h2>
        <p>
          {business
            ? 'From employee devices to infrastructure, start with the challenge you are solving.'
            : support
              ? 'Include your product model and the issue. For warranty or order help, add your purchase or order reference.'
              : 'Your work, priorities and budget help shape the right recommendation.'}
        </p>
        <p className="ab-form-note">
          This form prepares a request you can download. It does not send a message or place an
          order.
        </p>
      </div>
      {ready ? (
        <div className="ab-form ab-request-ready" role="status">
          <Check />
          <h3>Your request is prepared.</h3>
          <p>Download your details to share with Abstergo. Nothing has been sent yet.</p>
          <a
            className="ab-button"
            download="Abstergo-consultation.json"
            href={
              'data:application/json;charset=utf-8,' +
              encodeURIComponent(JSON.stringify(ready, null, 2))
            }
          >
            Download request <Download size={18} />
          </a>
          <button type="button" className="ab-text-button" onClick={() => setReady(null)}>
            Edit my request
          </button>
        </div>
      ) : (
        <form className="ab-form" onSubmit={submit}>
          <div className="ab-form-row">
            <label>
              Your name
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email address
              <input name="email" type="email" required autoComplete="email" />
            </label>
          </div>
          {business && (
            <div className="ab-form-row">
              <label>
                Organization
                <input name="organization" required autoComplete="organization" />
              </label>
              <label>
                Number of devices
                <input name="deviceCount" type="number" min="1" required />
              </label>
            </div>
          )}
          {business && (
            <div className="ab-form-row">
              <label>
                Your role
                <input name="role" required autoComplete="organization-title" />
              </label>
              <label>
                Current equipment / setup
                <input name="currentSetup" placeholder="Existing devices or infrastructure" />
              </label>
            </div>
          )}
          <ModernSelect
            name="service"
            label="What can we help you with?"
            value={service}
            onChange={setService}
            placeholder={
              support
                ? 'Choose a support topic'
                : business
                  ? 'Choose your business need'
                  : 'Choose a topic'
            }
            required
            error={attempted && !service}
            options={[
              ...new Set([
                service,
                ...(support
                  ? [
                      'Warranty',
                      'Preventive maintenance',
                      'Repair',
                      'Technical support',
                      'Product help',
                      'Order support',
                    ]
                  : business
                    ? [
                        'Equip a new team',
                        'Renew our computer fleet',
                        'Build a server infrastructure',
                        'Improve storage',
                        'Equip executives',
                        'Deploy workstations',
                        'Standardize employee equipment',
                      ]
                    : [
                        'Personal computer',
                        'Gaming',
                        'Creator workstation',
                        'Business computers',
                        'Server/storage',
                        'Loomic',
                        'Technical support',
                        'Other',
                      ]),
              ]),
            ].filter(Boolean)}
          />

          {!support && (
            <>
              <fieldset>
                <legend>What matters most?</legend>
                <PriorityChips
                  options={[
                    'Performance',
                    'Mobility',
                    'Battery life',
                    'Durability',
                    'Design',
                    'Budget',
                    'Professional software',
                  ]}
                />
              </fieldset>
              <div className="ab-form-row">
                <label>
                  Approximate budget
                  <input name="budget" placeholder="Amount and currency" />
                </label>
                <ModernSelect
                  name="timing"
                  label="When do you need it?"
                  value={timing}
                  onChange={setTiming}
                  required
                  error={attempted && !timing}
                  placeholder="Select your timeline"
                  options={['Today', 'This week', 'This month', 'Exploring']}
                />
              </div>
            </>
          )}
          {support && (
            <label>
              Product / order reference
              <input
                name="reference"
                required={/order|warranty/i.test(service)}
                placeholder="Model, purchase or order reference"
              />
            </label>
          )}
          <label>
            {support ? 'Describe the issue' : 'Tell us about your needs'}
            <textarea
              name="details"
              required
              rows={4}
              placeholder={
                support
                  ? 'What happened, and when did it start?'
                  : 'Software, working environment, goals and any existing equipment…'
              }
            />
          </label>
          <button className="ab-button" type="submit">
            Prepare my request <ArrowUpRight size={18} />
          </button>
        </form>
      )}
    </section>
  );
}
