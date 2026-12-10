"use client";

import { container } from "@/styles/mixins";
import styled from "styled-components";
import { useForm, type FieldValues } from "react-hook-form";
import { FONT, COLORS, BREAKPOINTS } from "@/styles/variables";
import { EmailIcon, PhoneIcon, LocationIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { CONTACT_SUBJECTS } from "@/data/options";

const Section = styled.section`
  padding: 60px 16px 100px;

  @media (max-width: ${BREAKPOINTS.md}px) { padding: 40px 16px 60px; }
  @media (max-width: ${BREAKPOINTS.sm}px) { padding: 24px 16px 40px; }
`;

const Wrapper = styled.div`
  ${container}
  display: flex;
  gap: 48px;

  @media (max-width: ${BREAKPOINTS.md}px) {
    flex-direction: column;
    gap: 40px;
  }
`;

/* ---------- LEFT ---------- */

const Left = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 48px;
`;

const ContactText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const ContactBig = styled.h1`
  color: ${COLORS.textPrimary};
  font-family: ${FONT.helvetica};
  font-size: clamp(56px, 9vw, 100px);
  font-weight: 400;
  line-height: 100%;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  margin: 0;
`;

const UsBlock = styled.div`
  padding: 20px;
  background: ${COLORS.accent};
  color: ${COLORS.white};
  font-family: ${FONT.helvetica};
  font-size: clamp(56px, 9vw, 100px);
  font-weight: 400;
  line-height: 100%;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  display: inline-block;
  align-self: flex-start;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${COLORS.textInput};
  font-family: ${FONT.urbanist};
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;
  overflow-wrap: anywhere;

  svg { flex-shrink: 0; }

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    @media (hover: hover) { &:hover { color: ${COLORS.brandPink}; } }
  }
`;

/* ---------- DIVIDER ---------- */

const Divider = styled.div`
  width: 1px;
  flex-shrink: 0;
  background: ${COLORS.divider};

  @media (max-width: ${BREAKPOINTS.md}px) {
    width: 100%;
    height: 1px;
  }
`;

/* ---------- RIGHT ---------- */

const Right = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Title = styled.h2`
  color: ${COLORS.headingDark};
  font-family: ${FONT.helvetica};
  font-size: 30px;
  font-weight: 500;
  line-height: 140%;
  margin: 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const TwoColumn = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px 48px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 8px;
`;

const Label = styled.label`
  color: ${COLORS.textPrimary};
  font-family: ${FONT.urbanist};
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
`;

const Input = styled.input`
  border: none;
  border-bottom: 1px solid ${COLORS.borderInput};
  padding: 6px 0;
  color: ${COLORS.textMuted};
  font-family: ${FONT.urbanist};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;

  width: 100%;
  background: transparent;
  transition: border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  &:focus { outline: none; }
  &:focus-visible { outline: none; border-bottom-color: ${COLORS.brandPink}; box-shadow: 0 1px 0 ${COLORS.brandPink}; }
`;

const Select = styled.select`
  border: none;
  border-bottom: 1px solid ${COLORS.borderInput};
  padding: 6px 0;
  color: ${COLORS.textMuted};
  font-family: ${FONT.urbanist};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;

  width: 100%;
  background: transparent;
  transition: border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  &:focus { outline: none; }
  &:focus-visible { outline: none; border-bottom-color: ${COLORS.brandPink}; box-shadow: 0 1px 0 ${COLORS.brandPink}; }
`;

const MessageInput = styled.textarea`
  width: 100%;
  border: none;
  border-bottom: 1px solid ${COLORS.borderInput};
  padding: 6px 0 20px 0;
  min-height: 120px;
  resize: none;
  color: ${COLORS.textMuted};
  font-family: ${FONT.urbanist};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;

  width: 100%;
  background: transparent;
  transition: border-color 0.3s cubic-bezier(0.22, 1, 0.36, 1);

  &:focus { outline: none; }
  &:focus-visible { outline: none; border-bottom-color: ${COLORS.brandPink}; box-shadow: 0 1px 0 ${COLORS.brandPink}; }
`;

const CheckboxRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  font-family: ${FONT.urbanist};
  color: ${COLORS.textMuted};
  font-size: 16px;
  line-height: 24px;

  a { color: ${COLORS.error}; }
`;

const ContactHeader = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data: FieldValues) => console.log(data);

  return (
    <Section>
      <Wrapper>
        {/* LEFT */}
        <Left>
          <ContactText>
            <ContactBig>CONTACT</ContactBig>
            <UsBlock>US</UsBlock>
          </ContactText>

          <ContactInfo>
            <InfoRow>
              <EmailIcon size={24} color={COLORS.textPrimary} />
              <a href="mailto:info@loopspace.com">info@loopspace.com</a>
            </InfoRow>
            <InfoRow>
              <PhoneIcon size={24} color={COLORS.textPrimary} />
              <a href="tel:+14065550120">(406) 555-0120</a>
            </InfoRow>
            <InfoRow>
              <LocationIcon size={18} color={COLORS.textPrimary} />
              <span>4140 Parker Rd. Allentown, New Mexico 31134</span>
            </InfoRow>
          </ContactInfo>
        </Left>

        <Divider />

        {/* RIGHT */}
        <Right>
          <Title>Enquiries</Title>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <TwoColumn>
              <FieldGroup>
                <Label htmlFor="contact-name">Full Name*</Label>
                <Input placeholder="Enter your full name" id="contact-name" {...register("name")} />
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="contact-email">Email*</Label>
                <Input type="email" autoComplete="email" placeholder="Enter your email" id="contact-email" {...register("email")} />
              </FieldGroup>
            </TwoColumn>

            <TwoColumn>
              <FieldGroup>
                <Label htmlFor="contact-phone">Phone Number*</Label>
                <Input type="tel" autoComplete="tel" placeholder="Enter your phone number" id="contact-phone" {...register("phone")} />
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="contact-subject">Subject*</Label>
                <Select id="contact-subject" {...register("subject")}>
                  <option value="">Select subject</option>
                  {CONTACT_SUBJECTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </Select>
              </FieldGroup>
            </TwoColumn>

            <FieldGroup>
              <Label htmlFor="contact-message">Message*</Label>
              <MessageInput placeholder="Type your message..." id="contact-message" {...register("message")} />
            </FieldGroup>

            <CheckboxRow>
              <input type="checkbox" id="contact-agree" {...register("agree")} />
              <span>
                I agree to the{" "}
                <a href="#">Terms & Conditions</a> and{" "}
                <a href="#">Privacy Policy</a>.
              </span>
            </CheckboxRow>

            <Button type="submit" arrow arrowColor="#fff">
              Submit
            </Button>
          </Form>
        </Right>
      </Wrapper>
    </Section>
  );
};

export default ContactHeader;