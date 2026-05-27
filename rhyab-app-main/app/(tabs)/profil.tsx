// app/(tabs)/profil.tsx
import GradientBackground from "@/components/GradientBackground";
import { Colors } from "@/constants/theme";
import { HistoryEntry, useHistory } from "@/store/HistoryContext";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import { useMemo, useState, type ComponentProps } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type ProfileIconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

const PROFILE_ICON_OPTIONS: ProfileIconName[] = [
  "account",
  "account-circle",
  "account-star",
  "account-heart",
  "account-check",
];

export default function ProfilScreen() {
  const router = useRouter();
  const { history, removeEntry } = useHistory();
  const [expandedEntryId, setExpandedEntryId] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showProfileSettings, setShowProfileSettings] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [profileName, setProfileName] = useState("Anna");
  const [avatarIcon, setAvatarIcon] = useState<ProfileIconName>("account");
  const [draftProfileName, setDraftProfileName] = useState(profileName);
  const [draftAvatarIcon, setDraftAvatarIcon] =
    useState<ProfileIconName>(avatarIcon);
  const [weight, setWeight] = useState("");

  // Sjekk om det er noen smerteoppføring fra 6+ dager siden med smertenivå > 6
  const shouldShowTerapeut = useMemo(() => {
    const sixDaysAgo = new Date();
    sixDaysAgo.setDate(sixDaysAgo.getDate() - 6);

    return history.some((entry) => {
      if (entry.type !== "smerte") return false;
      if (entry.smertenivå <= 6) return false;

      // Parse the date from the entry (format: "fredag 01. mai 2026")
      const entryDate = parseDate(entry.date);
      if (!entryDate) return false;

      return entryDate <= sixDaysAgo;
    });
  }, [history]);

  // Hjelpefunksjon for å parse norsk datoformat
  const parseDate = (dateStr: string): Date | null => {
    const months: Record<string, number> = {
      januar: 0,
      februar: 1,
      mars: 2,
      april: 3,
      mai: 4,
      juni: 5,
      juli: 6,
      august: 7,
      september: 8,
      oktober: 9,
      november: 10,
      desember: 11,
    };
    const parts = dateStr.toLowerCase().split(" ");
    if (parts.length < 3) return null;

    const day = parseInt(parts[1]?.replace(".", "") || "0");
    const month = months[parts[2] || ""];
    const year = parseInt(parts[3] || "0");

    if (isNaN(day) || month === undefined || isNaN(year)) return null;
    return new Date(year, month, day);
  };

  const openProfileSettings = () => {
    setDraftProfileName(profileName);
    setDraftAvatarIcon(avatarIcon);
    setShowProfileSettings(true);
  };

  const saveProfileSettings = () => {
    const nextName = draftProfileName.trim();
    setProfileName(nextName.length > 0 ? nextName : "Anna");
    setAvatarIcon(draftAvatarIcon);
    setShowProfileSettings(false);
  };

  const renderEntry = (entry: HistoryEntry) => {
    const cardContent =
      entry.type === "smerte" ? (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.badge, styles.badgeSmerte]}>
              <Text style={styles.badgeText}>Smertedagbok</Text>
            </View>
            <Text style={styles.cardDate}>{entry.date}</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Smertested</Text>
            <Text style={styles.cardValue}>{entry.smertested || "–"}</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Smertenivå</Text>
            <Text style={styles.cardValue}>{entry.smertenivå} / 10</Text>
          </View>
          {entry.melding ? (
            <View style={styles.cardRow}>
              <Text style={styles.cardLabel}>Melding</Text>
              <Text style={styles.cardValue}>{entry.melding}</Text>
            </View>
          ) : null}
        </View>
      ) : (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.badge, styles.badgeHoppover]}>
              <Text style={styles.badgeText}>Hopp over</Text>
            </View>
            <Text style={styles.cardDate}>{entry.date}</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Type</Text>
            <Text style={styles.cardValue}>{entry.selectedOption}</Text>
          </View>
          {entry.reasons.length > 0 && (
            <View style={styles.cardRow}>
              <Text style={styles.cardLabel}>Årsaker</Text>
              <Text style={styles.cardValue}>{entry.reasons.join(", ")}</Text>
            </View>
          )}
          {entry.otherReason ? (
            <View style={styles.cardRow}>
              <Text style={styles.cardLabel}>Annet</Text>
              <Text style={styles.cardValue}>{entry.otherReason}</Text>
            </View>
          ) : null}
        </View>
      );

    return (
      <TouchableOpacity
        key={entry.id}
        onPress={() =>
          setExpandedEntryId(expandedEntryId === entry.id ? null : entry.id)
        }
        activeOpacity={0.7}
      >
        {cardContent}
      </TouchableOpacity>
    );
  };

  const renderEntryModal = (entry: HistoryEntry) => {
    const cardContent =
      entry.type === "smerte" ? (
        <View style={styles.cardModal}>
          <View style={styles.cardHeader}>
            <View style={[styles.badge, styles.badgeSmerte]}>
              <Text style={styles.badgeText}>Smertedagbok</Text>
            </View>
            <Text style={styles.cardDateModal}>{entry.date}</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabelModal}>Smertested</Text>
            <Text style={styles.cardValueModal}>{entry.smertested || "–"}</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabelModal}>Smertenivå</Text>
            <Text style={styles.cardValueModal}>{entry.smertenivå} / 10</Text>
          </View>
          {entry.melding ? (
            <View style={styles.cardRow}>
              <Text style={styles.cardLabelModal}>Melding</Text>
              <Text style={styles.cardValueModal}>{entry.melding}</Text>
            </View>
          ) : null}
        </View>
      ) : (
        <View style={styles.cardModal}>
          <View style={styles.cardHeader}>
            <View style={[styles.badge, styles.badgeHoppover]}>
              <Text style={styles.badgeText}>Hopp over</Text>
            </View>
            <Text style={styles.cardDateModal}>{entry.date}</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabelModal}>Type</Text>
            <Text style={styles.cardValueModal}>{entry.selectedOption}</Text>
          </View>
          {entry.reasons.length > 0 && (
            <View style={styles.cardRow}>
              <Text style={styles.cardLabelModal}>Årsaker</Text>
              <Text style={styles.cardValueModal}>
                {entry.reasons.join(", ")}
              </Text>
            </View>
          )}
          {entry.otherReason ? (
            <View style={styles.cardRow}>
              <Text style={styles.cardLabelModal}>Annet</Text>
              <Text style={styles.cardValueModal}>{entry.otherReason}</Text>
            </View>
          ) : null}
        </View>
      );

    return (
      <TouchableOpacity key={entry.id} activeOpacity={0.7}>
        {cardContent}
      </TouchableOpacity>
    );
  };

  return (
    <GradientBackground>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.headerWrapper}>
            <View style={styles.headerSpacer} />
            <View style={styles.header}>
              <View style={styles.avatarContainer}>
                <View style={styles.avatar}>
                  <MaterialCommunityIcons
                    name={avatarIcon}
                    size={68}
                    color={Colors.white}
                  />
                </View>
              </View>
              <Text style={styles.username}>{profileName}</Text>
            </View>
            <TouchableOpacity
              style={styles.settingsBtn}
              onPress={() => setShowSettings(true)}
            >
              <MaterialCommunityIcons
                name="cog"
                size={24}
                color={Colors.white}
              />
            </TouchableOpacity>
          </View>

          {/* 4-Button Grid */}
          <View style={styles.buttonGrid}>
            <TouchableOpacity
              style={styles.gridBtn}
              onPress={() => router.push("/exercises")}
            >
              <MaterialCommunityIcons
                name="dumbbell"
                size={32}
                color={Colors.black}
              />
              <Text style={styles.gridBtnText}>Øvelser</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.gridBtn}
              onPress={() => router.push("/kalender")}
            >
              <MaterialCommunityIcons
                name="calendar"
                size={32}
                color={Colors.black}
              />
              <Text style={styles.gridBtnText}>Kalender</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.gridBtn}
              onPress={() => setShowHistory(true)}
            >
              <MaterialCommunityIcons
                name="history"
                size={32}
                color={Colors.black}
              />
              <Text style={styles.gridBtnText}>Historikk</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.gridBtn,
                !shouldShowTerapeut && styles.gridBtnDisabled,
              ]}
              onPress={() =>
                shouldShowTerapeut
                  ? alert("Kontakt terapeut")
                  : alert(
                      "Denne knappen aktiveres når du har hatt smerte over 6 i minst 6 dager. Fortsett å logge treningsøktene dine.",
                    )
              }
              disabled={!shouldShowTerapeut}
            >
              <View style={styles.terapeutContent}>
                <MaterialCommunityIcons
                  name="phone"
                  size={32}
                  color={shouldShowTerapeut ? Colors.black : Colors.gray}
                />
                <Text
                  style={[
                    styles.gridBtnText,
                    !shouldShowTerapeut && styles.gridBtnTextDisabled,
                  ]}
                >
                  Kontakt terapeut
                </Text>
                {!shouldShowTerapeut && (
                  <TouchableOpacity
                    onPress={() =>
                      alert(
                        "Denne knappen aktiveres når du har hatt smerte over 6 i minst 6 dager. Fortsett å logge treningsøktene dine.",
                      )
                    }
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <MaterialCommunityIcons
                      name="information-outline"
                      size={18}
                      color={Colors.gray}
                    />
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Settings Modal */}
        <Modal
          visible={showSettings}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowSettings(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {/* Header with Back Button */}
              <View style={styles.modalHeader}>
                <TouchableOpacity onPress={() => setShowSettings(false)}>
                  <MaterialCommunityIcons
                    name="arrow-left"
                    size={28}
                    color={Colors.black}
                  />
                </TouchableOpacity>
                <Text style={styles.modalTitle}>Innstillinger</Text>
                <View style={{ width: 28 }} />
              </View>

              {/* Settings List */}
              <ScrollView showsVerticalScrollIndicator={false}>
                {/* Account Section */}
                <View style={styles.settingsSection}>
                  <Text style={styles.sectionHeader}>Konto</Text>

                  <TouchableOpacity
                    style={styles.settingsListItem}
                    onPress={openProfileSettings}
                  >
                    <MaterialCommunityIcons
                      name="account"
                      size={24}
                      color={Colors.black}
                    />
                    <Text style={styles.settingItemLabel}>Profil</Text>
                    <MaterialCommunityIcons
                      name="chevron-right"
                      size={24}
                      color="rgba(0,0,0,0.3)"
                    />
                  </TouchableOpacity>
                </View>

                {/* Privacy & Support Section */}
                <View style={styles.settingsSection}>
                  <Text style={styles.sectionHeader}>Privatliv & Support</Text>

                  <TouchableOpacity
                    style={[styles.settingsListItem, styles.lastItem]}
                    onPress={() =>
                      alert(
                        "Personvernerklæring:\n\nVi respekterer ditt privatliv og beskytter dine personlige data.",
                      )
                    }
                  >
                    <MaterialCommunityIcons
                      name="file-document"
                      size={24}
                      color={Colors.black}
                    />
                    <Text style={styles.settingItemLabel}>
                      Personvernerklæring
                    </Text>
                    <MaterialCommunityIcons
                      name="chevron-right"
                      size={24}
                      color="rgba(0,0,0,0.3)"
                    />
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* Profile Settings Modal */}
        <Modal
          visible={showProfileSettings}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowProfileSettings(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <TouchableOpacity onPress={() => setShowProfileSettings(false)}>
                  <MaterialCommunityIcons
                    name="arrow-left"
                    size={28}
                    color={Colors.black}
                  />
                </TouchableOpacity>
                <Text style={styles.modalTitle}>Profil</Text>
                <View style={{ width: 28 }} />
              </View>

              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.profileSettingsBody}
              >
                <Text style={styles.profileFieldLabel}>Profilnavn</Text>
                <TextInput
                  style={styles.profileNameInput}
                  value={draftProfileName}
                  onChangeText={setDraftProfileName}
                  placeholder="Skriv profilnavn"
                  placeholderTextColor="rgba(0,0,0,0.35)"
                  autoCapitalize="words"
                  maxLength={30}
                />

                <Text style={styles.profileFieldLabel}>Velg ikonbilde</Text>
                <View style={styles.iconPickerRow}>
                  {PROFILE_ICON_OPTIONS.map((iconName) => {
                    const selected = draftAvatarIcon === iconName;
                    return (
                      <TouchableOpacity
                        key={iconName}
                        style={[
                          styles.iconChoice,
                          selected && styles.iconChoiceSelected,
                        ]}
                        onPress={() => setDraftAvatarIcon(iconName)}
                        activeOpacity={0.8}
                      >
                        <MaterialCommunityIcons
                          name={iconName}
                          size={34}
                          color={selected ? Colors.white : Colors.black}
                        />
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <TouchableOpacity
                  style={styles.profileSaveBtn}
                  onPress={saveProfileSettings}
                  activeOpacity={0.85}
                >
                  <Text style={styles.profileSaveBtnText}>Lagre profil</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* History Modal */}
        <Modal
          visible={showHistory}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowHistory(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {/* Header with Back Button */}
              <View style={styles.modalHeader}>
                <TouchableOpacity onPress={() => setShowHistory(false)}>
                  <MaterialCommunityIcons
                    name="arrow-left"
                    size={28}
                    color={Colors.black}
                  />
                </TouchableOpacity>
                <Text style={styles.modalTitle}>Historikk</Text>
                <View style={{ width: 28 }} />
              </View>

              {/* History List */}
              <ScrollView showsVerticalScrollIndicator={false}>
                {history.length === 0 ? (
                  <View style={styles.emptyHistoryState}>
                    <MaterialCommunityIcons
                      name="inbox"
                      size={48}
                      color="rgba(0,0,0,0.2)"
                    />
                    <Text style={styles.emptyHistoryText}>
                      Ingen oppføringer ennå
                    </Text>
                  </View>
                ) : (
                  <View style={styles.historyList}>
                    {history.map(renderEntryModal)}
                  </View>
                )}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 84,
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  username: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.white,
    marginBottom: 16,
  },
  usernameInput: {
    fontSize: 24,
    fontWeight: "800",
    color: Colors.white,
    marginBottom: 16,
    textAlign: "center",
    minWidth: 180,
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.35)",
  },
  section: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: Colors.white,
    marginBottom: 12,
  },
  cardsContainer: {
    gap: 12,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.22)",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.38)",
    shadowColor: Colors.black,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
  },
  cardModal: {
    backgroundColor: "rgba(0,0,0,0.04)",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.1)",
    shadowColor: Colors.black,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  badge: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeSmerte: {
    backgroundColor: Colors.backgroundStart,
  },
  badgeHoppover: {
    backgroundColor: "#0066ff",
  },
  badgeText: {
    color: Colors.white,
    fontWeight: "700",
    fontSize: 12,
  },
  cardDate: {
    fontSize: 12,
    color: Colors.white,
    opacity: 0.65,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 5,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.2)",
    gap: 12,
  },
  cardLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.white,
    opacity: 0.75,
    minWidth: 90,
  },
  cardValue: {
    fontSize: 13,
    color: Colors.white,
    flex: 1,
    textAlign: "right",
  },
  cardDateModal: {
    fontSize: 12,
    color: Colors.black,
    opacity: 0.6,
  },
  cardLabelModal: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.black,
    opacity: 0.7,
    minWidth: 90,
  },
  cardValueModal: {
    fontSize: 13,
    color: Colors.black,
    flex: 1,
    textAlign: "right",
  },
  emptyState: {
    alignItems: "center",
    marginTop: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.white,
    marginBottom: 8,
  },
  headerWrapper: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 32,
    paddingHorizontal: 0,
  },
  headerSpacer: {
    width: 44,
    height: 44,
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    width: "100%",
    paddingBottom: 40,
    shadowColor: Colors.black,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 8,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.black,
  },
  settingsSection: {
    paddingVertical: 8,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: "700",
    color: "rgba(0,0,0,0.5)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  settingsListItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.08)",
    gap: 12,
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  settingItemLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
    color: Colors.black,
  },
  buttonGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 32,
    gap: 12,
  },
  gridBtn: {
    width: "48%",
    backgroundColor: Colors.white,
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    shadowColor: Colors.black,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  gridBtnText: {
    color: Colors.black,
    fontWeight: "700",
    fontSize: 14,
    textAlign: "center",
  },
  gridBtnDisabled: {
    backgroundColor: "rgba(255,255,255,0.5)",
  },
  gridBtnTextDisabled: {
    color: Colors.gray,
  },
  terapeutContent: {
    alignItems: "center",
    gap: 12,
  },
  historyList: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  emptyHistoryState: {
    alignItems: "center",
    paddingVertical: 80,
  },
  emptyHistoryText: {
    fontSize: 16,
    fontWeight: "600",
    color: "rgba(0,0,0,0.4)",
    marginTop: 12,
  },
  profileSettingsBody: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  profileFieldLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "rgba(0,0,0,0.7)",
    marginBottom: 8,
  },
  profileNameInput: {
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.16)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: Colors.black,
    marginBottom: 20,
  },
  iconPickerRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 24,
  },
  iconChoice: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.16)",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  iconChoiceSelected: {
    backgroundColor: Colors.backgroundStart,
    borderColor: Colors.backgroundStart,
  },
  profileSaveBtn: {
    backgroundColor: Colors.black,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  profileSaveBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
