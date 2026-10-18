"use client";

import { container } from "@/styles/mixins";
import styled from "styled-components";
import { useForm } from "react-hook-form";
import { FONT, COLORS, BREAKPOINTS } from "@/styles/variables";
import { EmailIcon, PhoneIcon, LocationIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { CONTACT_SUBJECTS } from "@/data/options";

const Section = styled.section`
  padding: 100px 0;
`;

const Wrapper = styled.div`
  ${container}
  display: flex;
  gap: 48px;
`;

/* ---------- LEFT ---------- */

const Left = styled.div`
  flex: 1;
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
  font-size: 100px;
  font-weight: 400;
  line-height: 100%;
  letter-spacing: -4px;
  text-transform: uppercase;
`;

const UsBlock = styled.div`
  padding: 20px;
  background: ${COLORS.accent};
  color: ${COLORS.white};
  font-family: ${FONT.helvetica};
  font-size: 100px;
  font-weight: 400;
  line-height: 100%;
  letter-spacing: -4px;
  text-transform: uppercase;
  display: inline-block;
  align-self: flex-start;
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 36px;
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

  a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s ease;
    &:hover { color: ${COLORS.brandPink}; }
  }
`;

/* ---------- DIVIDER ---------- */

const Divider = styled.div`
  width: 1px;
  background: ${COLORS.divider};
`;

/* ---------- RIGHT ---------- */

const Right = styled.div`
  flex: 1;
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
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const TwoColumn = styled.div`
  display: flex;
  gap: 100px;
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

  &:focus { outline: none; }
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

  &:focus { outline: none; }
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

  &:focus { outline: none; }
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
  const onSubmit = (data: any) => console.log(data);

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
                <Label>Full Name*</Label>
                <Input placeholder="Enter your full name" {...register("name")} />
              </FieldGroup>

              <FieldGroup>
                <Label>Email*</Label>
                <Input placeholder="Enter your email" {...register("email")} />
              </FieldGroup>
            </TwoColumn>

            <TwoColumn>
              <FieldGroup>
                <Label>Phone Number*</Label>
                <Input placeholder="Enter your phone number" {...register("phone")} />
              </FieldGroup>

              <FieldGroup>
                <Label>Subject*</Label>
                <Select {...register("subject")}>
                  <option value="">Select subject</option>
                  {CONTACT_SUBJECTS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </Select>
              </FieldGroup>
            </TwoColumn>

            <FieldGroup>
              <Label>Message*</Label>
              <MessageInput placeholder="Type your message..." {...register("message")} />
            </FieldGroup>

            <CheckboxRow>
              <input type="checkbox" {...register("agree")} />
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