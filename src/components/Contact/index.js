import React from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaInstagram, FaFacebook, FaYoutube, FaTwitter, FaGlobe } from "react-icons/fa";
import { contactConfig } from "../../siteData";
import * as L from "../Layout/styled";
import * as S from "./styled";

const iconMap = {
  instagram: FaInstagram,
  facebook: FaFacebook,
  youtube: FaYoutube,
  x: FaTwitter,
  website: FaGlobe,
};

function Contact() {
  const { title, subtitle, email, phone, address, social, socialIntro } = contactConfig;

  return (
    <L.Section id="kontakt">
      <L.SectionTitle>{title}</L.SectionTitle>
      <L.SectionSubtitle>{subtitle}</L.SectionSubtitle>

      <S.ContactGrid>
        <S.ContactItem href={`mailto:${email}`}>
          <S.ContactIcon>
            <FaEnvelope />
          </S.ContactIcon>
          <S.ContactInfo>
            <S.ContactLabel>Email</S.ContactLabel>
            <S.ContactValue>{email}</S.ContactValue>
          </S.ContactInfo>
        </S.ContactItem>

        <S.ContactItem href={`tel:${phone.replace(/\s/g, "")}`}>
          <S.ContactIcon>
            <FaPhone />
          </S.ContactIcon>
          <S.ContactInfo>
            <S.ContactLabel>Telefon</S.ContactLabel>
            <S.ContactValue>{phone}</S.ContactValue>
          </S.ContactInfo>
        </S.ContactItem>

        <S.ContactItem
          href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fullWidth"
        >
          <S.ContactIcon>
            <FaMapMarkerAlt />
          </S.ContactIcon>
          <S.ContactInfo>
            <S.ContactLabel>Adres</S.ContactLabel>
            <S.ContactValue>{address}</S.ContactValue>
          </S.ContactInfo>
        </S.ContactItem>
      </S.ContactGrid>

      {social?.length > 0 && (
        <>
          <S.SocialIntro>{socialIntro}</S.SocialIntro>
          <S.SocialLinks>
            {social.map((s, i) => {
            const Icon = iconMap[s.icon] || FaInstagram;
            return (
              <S.SocialLink
                key={i}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
              >
                <Icon size={24} />
              </S.SocialLink>
            );
          })}
          </S.SocialLinks>
        </>
      )}
    </L.Section>
  );
}

export default Contact;
